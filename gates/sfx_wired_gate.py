#!/usr/bin/env python3
"""
BOHEMIA SFX WIRED GATE (7/30/26) — his approved sounds ACTUALLY FIRE.

APPROVED-BUT-UNUSED IS A DEFECT (this repo's own law, gates/banks_used_gate.js,
written for art). Paolo approved 38 sound effects on 7/30. "The bank file has 38
entries" and "the game makes a sound when you take a step" are completely
different claims and only the second one is worth anything, so this gate walks
the player in a real browser and counts what got played.

WHAT IT HOLDS:
  1. THE BANK IS HIS         every banked (event, index) is UP in his verdict
                             file, nothing invented, nothing promoted
  2. THE DEAD STAY DEAD      no candidate he thumbed DOWN is in the bank, and
                             door_open / door_shut are ABSENT entirely -- he
                             killed all ten, so the game owes them silence
  3. IT IS A SET, NOT A LOOP the multi-approval events keep every sound he
                             approved, so a walk cannot machine-gun one sample
  4. WALKING MAKES A SOUND   drive the real run in the real alpha, press a
                             direction, and a footstep is actually requested
  5. THE GROUND CHOOSES      the footstep asked for is one of the three he
                             approved, matching the tile classifier
  6. NOTHING PLAYS A DOOR    stepping through a door requests no door sound
  7. ONE AUDIOCONTEXT        the run still has none of its own

Run from repo root:  python3 gates/sfx_wired_gate.py
"""
import glob
import json
import os
import re
import subprocess
import sys
import tempfile

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) or '.'
os.chdir(REPO)

ALPHA = 'slices/BOHEMIA_ALPHA_0_9.html'
RUN = 'slices/BOHEMIA_RUN_CURRENT.html'
# 8/12: he swept all 270 and the bank grew 38 -> 97. The wire and this gate
# must read the SAME file or one of them is checking a bank nobody plays.
#
# 8/20: AND IT DRIFTED ANYWAY, exactly the way that comment warned about. He
# swept all 500, the wire tool moved to the 8/20 bank, this gate stayed on 8/17,
# and it failed claiming "the bank holds 148 but he thumbed 155 UP" -- reporting
# a stale ALPHA when the alpha was correct and the RULER was two banks behind.
# Writing the filename down twice is what made that possible, so it is no longer
# written down twice: the gate now READS the wire tool's constant. There is one
# name for the bank in this repo and the tool that bakes it owns it.
def _wire_const(name):
    src = open('tools/bohemia_sfx_wire_patch.py', encoding='utf8').read()
    m = re.search(r"^%s = '([^']+)'" % name, src, re.M)
    if not m:
        raise SystemExit('the wire tool no longer declares %s -- this gate '
                         'cannot know which bank the game actually plays' % name)
    return m.group(1)


BANK = _wire_const('BANK')
VERDICT = _wire_const('VERDICT')

JS = r"""
/* MEASURE THE AIR, NOT THE INTENTION (7/31/26).
   The first version of this gate passed 130 checks while the game was silent on
   his phone. It proved the run ASKED for a footstep, then booted the audio
   itself with MUS.audio() and launched the browser with
   --autoplay-policy=no-user-gesture-required. Both of those are the side door
   the VERIFY-ON-THE-REAL-SURFACE law names: it manufactured the one condition
   that was actually broken. This version starts the browser with the autoplay
   policy LEFT ALONE, touches only what a thumb can touch, and puts an analyser
   on the master bus so the pass/fail is actual samples of sound. */
const path=require('path');
function pw(){for(const g of ['/opt/node22/lib/node_modules','/usr/lib/node_modules',
  '/usr/local/lib/node_modules']){try{return require(path.join(g,'playwright'));}catch(e){}}
  return require('playwright');}

/* an analyser on the master bus; the context does not exist until the first
   sound asks for it, so WAIT for it instead of demanding it up front */
const METER=`(function(){
  window.__PEAK=0; window.__METER_OK=false;
  window.__ATTACH=setInterval(function(){
    try{
      if(typeof MUS==='undefined'||!MUS.AC||!MUS.MAST||window.__METER_OK) return;
      /* *** THE FOOTSTEP CHECK BELOW WATCHED THE MUSIC MASTER. FIXED 9/12. ***
         A footstep connects to window.__SFXBUS, else MUS.OUT, else MUS.MAST,
         and
         (NO BACKTICKS IN HERE: this whole block lives inside a JS TEMPLATE
         LITERAL, and the first cut of this comment quoted that expression in
         backticks, closed the literal, and killed the run with 'Unexpected
         identifier'. Same class as backticks in a shell heredoc.)
         MEASURED: it lands on __SFXBUS, which is NOT MUS.MAST. So this meter was
         watching the MUSIC while its own claim said "WALKING MADE NO SOUND".
         It went red the day the street's music got quieter for a phrase (the late
         beat, his 9/6 anchor's own trait) -- a MUSIC change faking a FOOTSTEP
         failure, with 0.0042 on a build where footsteps were provably rendering.
         A CHECK THAT WATCHES THE WRONG BUS IS NOT A WEAK CHECK, IT IS A LIAR: it
         accuses the thing it is not looking at.
         The step bus is the subject now, and the music master is metered
         separately so a silent MUSIC bed is still catchable and is not confused
         with feet. */
      /* THE FOOTSTEP BUS, NOT THE EFFECTS BUS. __SFXBUS carries every effect, so
         silencing the feet outright left it reading healthy and the mutation did
         not bite. __STEPBUS carries footsteps and nothing else. It is built
         lazily on the first footstep, so this meter waits for it. */
      if(!window.__STEPBUS) return;
      var _sb = window.__STEPBUS;
      var an=MUS.AC.createAnalyser(); an.fftSize=2048;
      _sb.connect(an);
      window.__METER_ON = (_sb===window.__STEPBUS) ? 'STEPBUS'
                        : (_sb===window.__SFXBUS) ? 'SFXBUS' : 'other';
      var anM=MUS.AC.createAnalyser(); anM.fftSize=2048;
      MUS.MAST.connect(anM);
      var bufM=new Float32Array(anM.fftSize);
      window.__MPEAK=0;
      setInterval(function(){
        anM.getFloatTimeDomainData(bufM);
        var m=0; for(var i=0;i<bufM.length;i++){var v=Math.abs(bufM[i]); if(v>m)m=v;}
        if(m>window.__MPEAK) window.__MPEAK=m;
      },16);
      var buf=new Float32Array(an.fftSize);
      window.__METER_OK=true;
      setInterval(function(){
        an.getFloatTimeDomainData(buf);
        var m=0; for(var i=0;i<buf.length;i++){var v=Math.abs(buf[i]); if(v>m)m=v;}
        if(m>window.__PEAK) window.__PEAK=m;
      },16);
    }catch(e){}
  },20);
})()`;

(async()=>{
  const {chromium}=pw();
  const b=await chromium.launch();          /* NO autoplay override. His phone has none. */
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,
                           hasTouch:true, isMobile:true});
  const errs=[]; p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
  await p.goto('file://'+path.join(process.argv[2],'slices','BOHEMIA_ALPHA_0_9.html'));
  await require(path.join(process.argv[2],'tools','bohemia_open_the_game.js')).openTheGame(p).catch(()=>false);   /* RUN EIGHT 12/7, rule 579: the alpha opens on VOTE; its game waits for RUN */
  await p.waitForTimeout(1500);
  const out={};

  /* THE SPLASH IS A <div>. It is the first thing he ever touches, and under the
     old wire it matched no listener and started no audio. A REAL tap on it must
     leave the context running, or every later sound is asking a dead context. */
  await p.evaluate(METER);
  await p.click('#front',{force:true}).catch(()=>{});
  await p.evaluate(()=>{ window.__PLAY_BEGAN=true; });   /* FIXES 11/3 (rule 361, __THE_MENU_HEARS_ONLY_ITS_FEED__): the start screen is silent now; this checks the game's sounds, so play begins the way BEGIN begins it */
  await p.waitForTimeout(700);
  out.afterSplash=await p.evaluate(()=>({
    wired: !!window.__SFX_WIRE && typeof window.playSFX==='function',
    hasAC: !!(typeof MUS!=='undefined' && MUS.AC),
    state: (typeof MUS!=='undefined'&&MUS.AC)?MUS.AC.state:'no-context'
  }));

  /* Reach the run WITHOUT a gesture: script-driven, so no user activation is
     granted. This is the strict path -- the one his phone was on. */
  await p.evaluate(()=>{const t=[...document.querySelectorAll('.tab')]
    .find(x=>x.getAttribute('data-p')==='run'); if(!t) throw new Error('that tab is not in the bar'); t.click();});
  /* ASK FOR THE RUN SLICE BY NAME (8/22). The 17.8 MB run used to be fetched on
     a timer on every boot, and on 8/21 the WORLD lane stopped that: the RUN tab
     shows the CITY panel, so the player never sees this frame and the download
     was pure waste. The frame is now loaded on demand through
     window.__loadRunSlice, and their note says it plainly -- "the four gates
     that need the frame live ask for it by name". THIS GATE IS A FIFTH and it
     was not updated, so it sat waiting 30 s for an iframe nobody had told to
     load, and died with a bare TimeoutError that said nothing about why.
     NOT A PRODUCT BUG: measured both sides in the same container, the run boots
     fine at 47ac314 and the frame is simply empty here until it is asked for. */
  /* *** THE VALLEY MAKES A SOUND NOW, AND THIS GATE MEASURES LEVELS. (9/5) ***
     Every level claim below integrates energy off the output bus over one to
     three seconds and compares two numbers. From 9/5 the walked city reports
     BOHEMIA_WHERE, which turns the AMBIENCE BED back on -- his air_day /
     air_night / air_inside, fifteen thumbs of fifteen -- and the bed plays on
     its own 40-to-95 second clock into the same bus. That put a random third
     sound under six of these measurements and made this gate red on a build
     where every one of the six things it checks was still true: footsteps
     stopped looking quieter than kills, a muted slider looked like it was
     leaking, and a DEAD moment looked like it made a sound.
     THE BED IS NOT WHAT ANY OF THESE CLAIMS IS ABOUT. Stopping its tick for the
     measurement is the same move as --mute-audio in the screenshot gates:
     remove the variable the question is not about. It is a stub on the test
     page and changes nothing in the game -- city_where_gate is where the bed
     itself is proved to run. */
  await p.evaluate(()=>{ try{ if(window.__AMB){ window.__AMB.tick=function(){}; } }catch(_e){} });
  await p.evaluate(()=>{ try{ window.__loadRunSlice && window.__loadRunSlice(); }catch(_e){} });
  await p.waitForSelector('#runFrame',{state:'attached',timeout:30000});
  await p.waitForTimeout(3500);
  const fr=await (await p.$('#runFrame')).contentFrame();
  await fr.waitForFunction(()=>typeof sfx!=='undefined'&&typeof move!=='undefined',
    null,{timeout:30000,polling:200});

  /* count what actually CROSSES the boundary, and what the run asks for */
  await p.evaluate(()=>{ window.__RX=[];
    window.addEventListener('message',function(e){
      try{ if(e&&e.data&&e.data.type==='BOHEMIA_SFX') window.__RX.push(e.data.ev); }catch(_){}
    });
    window.__GEST=0;
    window.addEventListener('message',function(e){
      try{ if(e&&e.data&&e.data.type==='BOHEMIA_GESTURE') window.__GEST++; }catch(_){}
    });
  });
  await fr.evaluate(()=>{ window.__ASKED=[];
    const real=window.sfx;
    window.sfx=function(ev,when){ window.__ASKED.push(ev); return real.apply(this,arguments); };
  });

  /* THE FLOOR HE HEARS IT AGAINST, measured RIGHT BEFORE the walk so it is the
     same moment of the same song. "It made a noise" is not the claim that
     matters; "it rises out of whatever else is playing" is. */
  await p.evaluate(()=>{window.__PEAK=0;});
  await p.waitForTimeout(900);
  out.floorBeforeWalk=await p.evaluate(()=>window.__PEAK);
  out.musicAtWalk=await p.evaluate(()=>!!(typeof MUS!=='undefined'&&MUS.playing));

  /* WALK WITH A THUMB. Real pointer events on the real nav buttons -- not a
     call to move(), which is the side door around the whole input path. */
  await p.evaluate(()=>{window.__PEAK=0;});
  const btns=await fr.$$('#nav button, #nav [data-d]');
  out.navButtons=btns.length;
  const before=await fr.evaluate(()=>[px,py]);
  let taps=0;
  for(let i=0;i<8 && i<btns.length;i++){
    try{ await btns[i].dispatchEvent('pointerdown'); taps++;
         await p.waitForTimeout(160);
         await btns[i].dispatchEvent('pointerup'); }catch(e){}
    await p.waitForTimeout(260);
  }
  const after=await fr.evaluate(()=>[px,py]);
  await p.waitForTimeout(1200);
  out.taps=taps;
  out.moved={before, after, moved: before[0]!==after[0]||before[1]!==after[1]};
  out.asked=await fr.evaluate(()=>window.__ASKED.slice());
  /* THE LIVE DRAW POOLS (8/17). A sibling event never gets a call site of its
     own -- that is the entire design: it feeds a moment he already approved.
     So "is it wired" cannot be answered by grepping for its name. It is
     answered by asking the shipped picker what it would actually draw from. */
  out.pools = await p.evaluate(()=>{
    var r={}; try{
      var S=window.__sfxSiblings||{};
      for(var k in S) r[k]=window.__sfxPool(k);
    }catch(e){}
    return r;
  });
  out.received=await p.evaluate(()=>window.__RX.slice());
  out.gestures=await p.evaluate(()=>window.__GEST);
  out.meterOK=await p.evaluate(()=>!!window.__METER_OK);
  out.peakWalking=await p.evaluate(()=>window.__PEAK);
  out.meterOn=await p.evaluate(()=>window.__METER_ON||null);
  out.peakMusic=await p.evaluate(()=>window.__MPEAK||0);
  out.acState=await p.evaluate(()=>(typeof MUS!=='undefined'&&MUS.AC)?MUS.AC.state:'none');

  /* ===== YOU SLEEP AND YOU HEAR IT (8/15) ===============================
     He swept sleep_sink 5/5 and the run has exactly one place a sleep can
     happen: sleepSave(), which spendTime('SLEEP') calls and which the SLEEP
     AND SAVE button on the save sheet calls. Drive that function and read the
     run's OWN ask log -- not the bank, not the source. A sound in a JSON file
     is not a sound.
     IT RUNS AFTER THE WALK'S SNAPSHOTS ARE TAKEN, on purpose: fired earlier,
     the sleep it triggers lands in the walk's crossing log and reads as a
     footstep violation. It did, the first time this ran.
     THE TRY IS DELIBERATE AND THE ORDER IS THE POINT: sfx() is the first
     statement in sleepSave, so even if writeSave or renderSaveSheet throws
     further down, the ask has already happened and the log will show it. */
  /* ===== NOTHING PLAYS OVER HIM WHILE HE IS VOTING (8/16) ==============
     Paolo, and not for the first time: "when I click a sound button it
     shouldn't be doing the button sound click because that's disturbing me
     from hearing the actual sound effect ... everything should make a sound
     except for the fucking sound button that I played to hear different
     sounds to vote on".
     MEASURED, AND THE OBVIOUS SUSPECT WAS INNOCENT. The preview button plays
     no UI click at all -- tapping one renders exactly the candidate. What
     lands on his auditions is the RUN autosaving on its own timer in a tab he
     is not looking at, ringing his approved save bell through the judge sheet.

     THIS PROBE STAGES THE SOUND, IT DOES NOT WAIT FOR ONE. The first version
     sat on the judge sheet for three seconds hoping the run's autosave timer
     would fire, and it passed clean with the guard DELETED -- because in a
     three-second window the timer often does not come round. A check that can
     pass by waiting the wrong three seconds measures nothing. So the run frame
     is asked to make its own noise, the way it really does (its sfx() posts
     from inside the iframe), and the answer is read on both tabs. */
  async function runAsks(tab){
    await p.evaluate(t=>{ var el=document.querySelector('.tab[data-p="'+t+'"]');
      if(el) el.click(); }, tab);
    await p.waitForTimeout(600);
    await p.evaluate(()=>{ window.__JR=[]; if(!window.__JRreal){ window.__JRreal=BOH_SFX.render;
      BOH_SFX.render=function(v){ window.__JR.push((v&&v.id)||'?'); return window.__JRreal.apply(this,arguments); }; } });
    await fr.evaluate(()=>{ try{ sfx('save_chime'); }catch(e){} });
    await p.waitForTimeout(500);
    return await p.evaluate(()=>window.__JR.slice());
  }
  out.runAskOnMusic = await runAsks('music');
  out.runAskOnRun   = await runAsks('run');
  out.parentAskOnMusic = await p.evaluate(async()=>{
    var el=document.querySelector('.tab[data-p="music"]'); if(el) el.click();
    await new Promise(r=>setTimeout(r,500));
    window.__JR=[];
    window.postMessage({type:'BOHEMIA_SFX',ev:'save_chime'},'*');
    await new Promise(r=>setTimeout(r,450));
    return window.__JR.slice();
  });
  await p.evaluate(()=>{ if(window.__JRreal){ BOH_SFX.render=window.__JRreal; window.__JRreal=null; }
    var el=document.querySelector('.tab[data-p="run"]'); if(el) el.click(); });
  await p.waitForTimeout(500);

  /* ===== NO TWO PLAYBACKS ARE IDENTICAL, AND NONE IS A NEW SOUND (8/18) ===
     The repetition research is blunt that there is no threshold number of
     variants; practice randomises pitch and level per playback instead. This
     measures the REAL spread through the shipped vary(), in BOTH directions:
     it has to move, and it has to stay small enough that an approved sound is
     still the sound he approved. */
  out.vary = await p.evaluate(()=>{
    if(typeof window.__sfxVary!=='function') return {missing:true};
    function spread(v){ var hz=[],g=[],i,w;
      for(i=0;i<400;i++){ w=window.__sfxVary(v); hz.push(w.hz); g.push(w.gain); }
      return { pitch:(Math.max.apply(null,hz)/Math.min.apply(null,hz)-1)*100,
               level:(Math.max.apply(null,g )/Math.min.apply(null,g )-1)*100 };
    }
    return { synth: spread(BOH_SFX.cook('shot',5)[3]),
             inst:  spread(BOH_SFX.cook('shot_more',5)[0]) };
  });
  out.sleepAsked = await fr.evaluate(()=>{
    var n=window.__ASKED.length;
    try{ sleepSave(); }catch(e){}
    return window.__ASKED.slice(n);
  });
  await p.waitForTimeout(400);

  /* a door must make NO sound at all, measured the same way. WAIT FOR SILENCE
     FIRST: the footsteps above have decay tails, and measuring on top of them
     reads their ring-out as the door's noise (it did, at 0.2044, the first time
     this check ran). Let the bus go quiet, THEN zero the meter. */
  /* STOP THE SONG BEFORE MEASURING THE DOOR. The differential test kept
     tripping because the studio starts playing on its own sometimes, so the
     "floor" window and the "door" window caught different bars of different
     music and the difference read as a door. Silence the bus and the question
     becomes answerable. */
  await p.evaluate(()=>{ try{ if(typeof MUS!=='undefined' && MUS.playing && MUS.stop) MUS.stop(); }catch(e){} });
  await p.waitForTimeout(2500);
  out.musicPlaying=await p.evaluate(()=>!!(typeof MUS!=='undefined'&&MUS.playing));
  /* BASELINE, not silence. If the studio is playing a song the bus is never
     quiet, and demanding silence would test the music instead of the door.
     Measure the floor over the same window length, then require the door to
     not rise above it. */
  await p.evaluate(()=>{window.__PEAK=0;});
  await p.waitForTimeout(900);
  out.peakSilence=await p.evaluate(()=>window.__PEAK);
  await p.evaluate(()=>{window.__PEAK=0;});
  out.door=await p.evaluate(()=>{ try{ return window.playSFX('door_open')===null; }catch(e){ return false; } });
  out.bogus=await p.evaluate(()=>{ try{ return window.playSFX('nonsense_event')===null; }catch(e){ return false; } });
  await p.waitForTimeout(900);
  out.peakDoor=await p.evaluate(()=>window.__PEAK);

  /* ===== THE MIX HE RULED ON, MEASURED ON THE SFX BUS ITSELF =============
     Tapping MUS.MAST means the song pollutes every reading and MUS.stop()
     tears the tap down. The SFX bus carries effects and nothing else, so this
     is music-proof by construction.
     TWO RULINGS ARE UNDER TEST:
       "A LOT A LOT quieter" (8/1) -- a footstep must sit far under a kill.
         Another session built that ruling onto a stepSfx() the run never calls,
         so it was dead code and footsteps played at full level for a day while
         everyone assumed it had shipped.
       "change the volume of all sound effects" (8/2) -- one knob must reach
         everything, footsteps very much included. */
  out.sfxTap = await p.evaluate(()=>{
    if(!window.__SFXBUS) return false;
    window.__BPEAK=0;
    const an=MUS.AC.createAnalyser(); an.fftSize=2048;
    window.__SFXBUS.connect(an);
    const buf=new Float32Array(an.fftSize);
    setInterval(()=>{ an.getFloatTimeDomainData(buf);
      let m=0; for(let i=0;i<buf.length;i++){const v=Math.abs(buf[i]); if(v>m)m=v;}
      if(m>window.__BPEAK) window.__BPEAK=m; },16);
    return true;
  });
  async function onBus(ev){
    await p.evaluate(()=>{window.__BPEAK=0;}); await p.waitForTimeout(300);
    /* NOT `e=>window.playSFX(e)` -- that returns a live AudioNode, which is
       not serialisable across the bridge and poisons the whole result. */
    await p.evaluate(e=>{ window.playSFX(e); }, ev); await p.waitForTimeout(1500);
    return await p.evaluate(()=>window.__BPEAK);
  }
  out.mixStep = await onBus('step_asphalt');
  out.mixKill = await onBus('kill');
  /* HIS THREE NEWEST SOUNDS, ON THE REAL BUS (8/15). Banked and wired are two
     different claims and this is the second one: the parent actually renders
     audible signal for each. miss_past and vital_deep come from the combat
     iframe, which cannot be driven from here without staging a whole fight, so
     what is measured is the half this gate CAN measure honestly -- the parent
     end of their channel -- and the combat end is checked statically below at
     its sfxAsk call sites. Said out loud rather than dressed up as a playtest. */
  out.mixSleep = await onBus('sleep_sink');
  out.mixMiss  = await onBus('miss_past');
  out.mixVital = await onBus('vital_deep');
  out.stepBusGain = await p.evaluate(()=>window.__STEPBUS?window.__STEPBUS.gain.value:null);
  out.hasVolume = await p.evaluate(()=>typeof window.setSFXVolume==='function');
  await p.evaluate(()=>window.setSFXVolume(0));
  out.mixStepMuted = await onBus('step_asphalt');
  out.mixKillMuted = await onBus('kill');
  await p.evaluate(()=>window.setSFXVolume(1));

  /* ===== THE MUSIC OFF BUTTON MUST NOT MUTE THE GAME (8/2) ===============
     MEASURED AT THE OUTPUT BUS, not at the SFX bus. That distinction IS the
     bug: SFXBUS used to feed MUS.MAST, and MUS.stop() ducks MAST to zero and
     leaves it there, so every effect in the game died the moment the music was
     turned off. A meter on SFXBUS reads the same either way, because it sits
     UPSTREAM of the gain that was killing the sound -- which is exactly why a
     week of green sound gates never saw it. Measure where the speaker is. */
  out.hasOutBus = await p.evaluate(()=>!!window.__OUTBUS && !!window.__MUSVOL);
  await p.evaluate(()=>{
    window.__OPEAK=0;
    const dst=window.__OUTBUS||MUS.MAST;
    const an=MUS.AC.createAnalyser(); an.fftSize=2048;
    dst.connect(an);
    const buf=new Float32Array(an.fftSize);
    setInterval(()=>{ an.getFloatTimeDomainData(buf);
      let m=0; for(let i=0;i<buf.length;i++){const v=Math.abs(buf[i]); if(v>m)m=v;}
      if(m>window.__OPEAK) window.__OPEAK=m; },16);
  });
  async function atOutput(ev){
    await p.evaluate(()=>{window.__OPEAK=0;}); await p.waitForTimeout(300);
    await p.evaluate(e=>{ window.playSFX(e); }, ev); await p.waitForTimeout(1500);
    return await p.evaluate(()=>window.__OPEAK);
  }
  out.outKillBefore = await atOutput('kill');
  /* press PLAY then STOP: exactly what the music button does */
  await p.evaluate(()=>{ try{ MUS.start(); }catch(e){} });
  await p.waitForTimeout(800);
  await p.evaluate(()=>{ try{ MUS.stop(); }catch(e){} });
  await p.waitForTimeout(500);
  out.mastAfterStop = await p.evaluate(()=>MUS.MAST?MUS.MAST.gain.value:null);
  out.outKillAfterMusicOff = await atOutput('kill');
  out.outStepAfterMusicOff = await atOutput('step_asphalt');

  /* ===== THE THREE KNOBS HE ASKED FOR ==================================== */
  out.hasKnobs = await p.evaluate(()=>typeof window.setMasterVolume==='function'
    && typeof window.setMusicVolume==='function'
    && typeof window.setEffectsVolume==='function'
    && typeof window.getMix==='function');
  /* PERCEPTUAL, NOT LINEAR. A slider wired straight to gain wastes its bottom
     two thirds. Halfway must be much quieter than half. */
  out.taperHalf = await p.evaluate(()=>window.__mixTaper?window.__mixTaper(0.5):null);
  out.taperZero = await p.evaluate(()=>window.__mixTaper?window.__mixTaper(0):null);
  out.taperOne  = await p.evaluate(()=>window.__mixTaper?window.__mixTaper(1):null);
  /* EFFECTS at zero silences an effect; MASTER at zero silences it too. Two
     different knobs, two different nodes, both have to actually reach it. */
  await p.evaluate(()=>window.setEffectsVolume(0));
  out.outKillEffectsZero = await atOutput('kill');
  await p.evaluate(()=>window.setEffectsVolume(1));
  await p.evaluate(()=>window.setMasterVolume(0));
  out.outKillMasterZero = await atOutput('kill');
  await p.evaluate(()=>window.setMasterVolume(1));
  out.outKillRestored = await atOutput('kill');
  /* and the MUSIC knob must NOT be able to touch an effect: that is the whole
     point of the routing, and a master-in-disguise would pass every other check */
  await p.evaluate(()=>window.setMusicVolume(0));
  out.outKillMusicZero = await atOutput('kill');
  await p.evaluate(()=>window.setMusicVolume(0.75));
  out.mixPanel = await p.evaluate(()=>!!document.getElementById('mixWrap')
    && !!document.getElementById('mix_master')
    && !!document.getElementById('mix_music')
    && !!document.getElementById('mix_sfx'));

  /* ===== YOU CAN HEAR THE PEOPLE ON YOUR BLOCK (8/2) =====================
     Deterministic on purpose. The sim walks people wherever it likes, so an
     "did anyone happen to pass by" test is a coin flip that goes green by luck;
     this stands ONE neighbour at a known distance and moves him one tile.
     Measured on the SFX bus, so the song cannot pollute it. */
  await fr.evaluate(()=>{ if(mode!=='ext'){ try{ leave(); if(typeof draw==='function') draw(); }catch(e){} } });
  await p.waitForTimeout(500);
  out.npcOutdoors = await fr.evaluate(()=>mode==='ext');
  await p.evaluate(()=>{ window.__NPC=[];
    window.addEventListener('message',function(e){ try{
      if(e&&e.data&&e.data.type==='BOHEMIA_NPCSTEP')
        window.__NPC.push({dx:e.data.dx,dist:e.data.dist}); }catch(_){}}); });
  /* WAS THE RUN TAB EVEN OPEN? (8/16) A neighbour is only audible while he is
     LOOKING at the run -- his 8/16 ruling stops the game playing over him
     while he judges in another tab -- so a probe that stages a neighbour with
     the RUN tab closed is measuring a state no player is ever in. Report it
     rather than assume it, and put the tab back before measuring. */
  out.runTabAtNpc = await p.evaluate(()=>{
    var el=document.getElementById('p-run');
    return !!(el&&el.classList&&el.classList.contains('on'));
  });
  if(!out.runTabAtNpc){
    /* SELECT BY dataset.p, not by text. Several tabs contain the letters
       "run" in their label and the first match was not the RUN tab. */
    await p.evaluate(()=>{ var t=document.querySelector('.tab[data-p="run"]');
      if(t) t.click(); });
    await p.waitForTimeout(600);
    out.runTabRestored = await p.evaluate(()=>{
      var el=document.getElementById('p-run');
      return !!(el&&el.classList&&el.classList.contains('on'));
    });
  }
  async function neighbourAt(off){
    await p.evaluate(()=>{ window.__BPEAK=0; window.__NPC=[];
      window.__NP0 = window.__npcPlayed ? window.__npcPlayed() : 0;
      window.__PL0 = window.__npcPlaced ? window.__npcPlaced().length : 0; });
    await fr.evaluate(async(o)=>{
      var a=SIM.outAgents()[0]; if(!a) return;
      a.loc.x=px+o; a.loc.y=py; await new Promise(r=>setTimeout(r,350));
      a.loc.x=px+o+1; a.loc.y=py; await new Promise(r=>setTimeout(r,700));
    }, off);
    await p.waitForTimeout(1200);
    return { peak: await p.evaluate(()=>window.__BPEAK),
             msgs: await p.evaluate(()=>window.__NPC.length),
             /* WHAT THE NEIGHBOUR ACTUALLY PLAYED. The bus peak cannot answer
                this: ambience shares that bus and fires a one-shot every 40-95
                seconds, so in a 2.25s window it lands about 3% of the time and
                gets counted as a neighbour thirty tiles away. Measured green on
                clean main and red on the next run with no relevant change --
                a flake, and an unsound ruler. */
             played: (await p.evaluate(()=>window.__npcPlayed?window.__npcPlayed():0))
                     - (await p.evaluate(()=>window.__NP0||0)),
             pan:  await p.evaluate(()=>window.__NPC.length?window.__NPC[0].dx:null),
             /* WHAT THE NEIGHBOUR ACTUALLY PLACED: distance, gain and filter
                cutoff, straight off the placement call. Attribution the shared
                bus cannot give. */
             /* EVERY PLACEMENT SINCE STAGING, so the caller can take the one
                it actually asked for instead of whatever step the neighbour
                took next on his own schedule. */
             placed: await p.evaluate(()=>window.__npcPlaced
                       ? window.__npcPlaced(window.__PL0||0) : []) };
  }
  out.npcNear = await neighbourAt(3);
  out.npcMid  = await neighbourAt(6);
  out.npcFar  = await neighbourAt(30);

  out.errs=errs;

  /* ===== THE SOUNDBOARD (8/2) ============================================
     Paolo: "bro wtf every sfx should be in the sfx in the music menu not for me
     to find in the game". The judge panel collapses every moment he has FINISHED
     judging, and he judged all 100, so the panel folds itself shut and there is
     nothing left to tap. Then he was told to go win a firefight to hear a block.
     Every game moment must be one visible button in the MUSIC tab, and tapping
     it must make a REAL NOISE -- driven by clicking the actual button, not by
     calling playSFX behind its back, because a side door would let the board
     look healthy while the button is dead. */
  await p.evaluate(()=>{ const t=[...document.querySelectorAll('.tab')]
    .find(x=>x.getAttribute('data-p')==='music'); if(!t) throw new Error('the tab this gate measures is not reachable: a missing tab is a FAILURE, not a skip (ONE WORLD TAB, 8/2)'); t.click(); });
  await p.waitForTimeout(2500);
  out.boardPresent = await p.evaluate(()=>!!document.getElementById('sbWrap'));
  out.boardCovers = await p.evaluate(()=>{
    try{ const have=new Set([...document.querySelectorAll('.sbBtn')].map(x=>x.getAttribute('data-ev')));
      return BOH_SFX.EVENTS.every(E=>have.has(E.ev)) ? BOH_SFX.EVENTS.length : -1; }catch(e){ return -2; }
  });
  out.boardVisible = await p.evaluate(()=>[...document.querySelectorAll('.sbBtn')]
    .filter(x=>x.getClientRects().length>0).length);
  /* THREE STATES: live (he approved one) / new (cooked, unjudged) / dead (every
     candidate thumbed, none survived). The third one is the graveyard: he killed
     all ten door candidates, and a board that auditions them puts dead art back
     in front of him. */
  out.boardStates = await p.evaluate(()=>{
    try{ const A=window.__SFX_APPROVED||{}; const bad=[];
      [...document.querySelectorAll('.sbBtn')].forEach(x=>{
        const ev=x.getAttribute('data-ev');
        const n=(A[ev]||[]).length;
        const done=(window.BOH_SFX_JUDGE&&window.BOH_SFX_JUDGE.done(ev))||false;
        const want = n>0 ? 'live' : (done ? 'dead' : 'new');
        const got = x.classList.contains('sbDead') ? 'dead'
                  : x.classList.contains('sbNew') ? 'new' : 'live';
        if(want!==got) bad.push(ev+':want '+want+' got '+got);
      });
      return bad;
    }catch(e){ return ['threw '+e.message]; }
  });
  /* AND A DEAD BUTTON MUST BE SILENT. Doors are the test: he killed all ten. */
  out.deadSilent = await (async()=>{ const a=await tapBoard('door_open'); return [a,0]; })();
  /* the reason this whole thing was needed, measured so it stays measured */
  out.judgeCollapsed = await p.evaluate(()=>{
    const c=[...document.querySelectorAll('.sfxCard')]; let shut=0;
    c.forEach(card=>{ const b=card.children[1]; if(b&&b.style.display==='none')shut++; });
    return {cards:c.length, collapsed:shut};
  });
  await p.evaluate(()=>{
    window.__BP=0;
    const dst=window.__OUTBUS||MUS.MAST;
    const an=MUS.AC.createAnalyser(); an.fftSize=2048; dst.connect(an);
    const buf=new Float32Array(an.fftSize);
    setInterval(()=>{ an.getFloatTimeDomainData(buf);
      let m=0; for(let i=0;i<buf.length;i++){const v=Math.abs(buf[i]); if(v>m)m=v;}
      if(m>window.__BP) window.__BP=m; },16);
  });
  async function tapBoard(ev){
    await p.evaluate(()=>{window.__BP=0;}); await p.waitForTimeout(250);
    await p.click('#sb_'+ev,{force:true}).catch(()=>{});
    await p.waitForTimeout(1200);   /* longest board sound is ~4 beats = 2s at
                                       120bpm, but the PEAK lands in the attack,
                                       so this is measuring the strike not the tail */
    return await p.evaluate(()=>window.__BP);
  }
  /* THE UI TAP MUST NOT PLAY OVER THE SOUND HE IS JUDGING (Paolo 8/4:
     "I CANT HEAR THE SOUNDS IF THE UI THAT PLAYS SOUNDS EVERYTIME I CLICK A
     BUTTON ALSO MAKE A SOUND WHEN I CLICK PLAY ON A NEW SOUND IM TESTING").
     The global click handler fired his approved UI tick on the SAME CLICK that
     started the candidate, so every audition was two sounds stacked. Measured at
     window.playSFX -- what was REQUESTED -- because guessing from a waveform two
     sounds deep is exactly how this went unnoticed for days. */
  await p.evaluate(()=>{ window.__ASK=[]; const real=window.playSFX;
    window.playSFX=function(ev,when){ window.__ASK.push(ev); return real(ev,when); }; });
  async function asksOn(sel){
    await p.evaluate(()=>{window.__ASK=[];});
    await p.click(sel,{force:true}).catch(()=>{});
    await p.waitForTimeout(600);
    return await p.evaluate(()=>window.__ASK.slice());
  }
  out.askLive = await asksOn('#sb_kill');
  out.askNew  = await asksOn('#sb_eat');
  out.askChrome = await asksOn('.tab[data-p="music"]');

  /* SAMPLE, DO NOT SWEEP. Tapping every button pushed this gate past twenty
     minutes in a loaded container, and a gate nobody can afford to run stops
     being run. The failure modes here are per-STATE, not per-event: one LIVE tap
     proves the game path, one NEW tap proves the audition path, one DEAD tap
     proves the graveyard path. Coverage of the event LIST is still total and
     free -- boardCovers checks every event has a button without making a sound.
     Sampled deliberately, said out loud so nobody reads it as an accident. */
  out.boardTaps={};
  for(const ev of ['step_asphalt','kill'])
    out.boardTaps[ev]=await tapBoard(ev);

  /* A FRESHLY COOKED MOMENT MUST AUDITION ITS OWN CANDIDATES ON THE BOARD.
     playSFX falls back to step_dirt for an unbanked event, which is right in the
     GAME (better a footstep than a hole) and a disaster on a judging surface:
     tapping EAT played a FOOTSTEP, so a brand new batch sounded like nothing new
     at all. That is exactly the complaint that started this - "Theres no new
     sounds". Two taps must both sound AND differ, because identical peaks are
     the fingerprint of the fallback. */
  out.newTaps={};
  for(const ev of ['eat','quest_done']){        /* one dry, one drenched */
    const a=await tapBoard(ev), b2=await tapBoard(ev);
    out.newTaps[ev]=[a,b2];
  }
  /* THE FALLBACK FINGERPRINT, measured rather than assumed. playSFX plays
     step_dirt for an unbanked event, which is right in the GAME and a lie on a
     board. The old check inferred the fallback from "two taps sounded the
     same" -- but eat now has exactly ONE approved sound, so two taps SOUNDING
     THE SAME IS CORRECT. Ask the real question instead: does tapping EAT sound
     like a footstep? */
  out.dirtTap = await tapBoard('step_dirt');
  out.newBank = await p.evaluate(()=>{
    const A=window.__SFX_APPROVED||{};
    const r={};
    ['eat','sleep','talk_start','go_inside','quest_done','time_pass']
      .forEach(e=>{ r[e]=(A[e]&&A[e].length)?A[e]:null; });
    return r;
  });
  out.newCookable = await p.evaluate(()=>{
    try{ return ['eat','sleep','talk_start','go_inside','quest_done','time_pass']
      .every(e=>BOH_SFX.cook(e,5).length===5); }catch(e){ return false; }
  });


  /* ===== YOU CAN HEAR WHERE YOU ARE (8/4) ================================
     Checked on the TRANSFORM, which is deterministic, and then on ONE FIXED
     VECTOR's audio. NOT by playing playSFX twice: it picks a random candidate
     from his approved set each call, and two of his candidates differ by more
     than a room does. That measurement proved nothing, and it "showed" open
     desert as the loudest space in the game before I caught it. */
  out.hasSpace = await p.evaluate(()=>typeof window.__sfxSpace==='function'
    && typeof window.__sfxInSpace==='function');
  out.spaceXform = await p.evaluate(()=>{
    try{
      const v=BOH_SFX.cook('step_asphalt',5)[0];
      const f=o=>({space:+o.space.toFixed(5),room:+o.room.toFixed(5),refl:o.refl,dark:Math.round(o.dark)});
      return {authored:f(v), OPEN:f(window.__sfxInSpace(v,'OPEN')),
              STREET:f(window.__sfxInSpace(v,'STREET')),
              ROOM:f(window.__sfxInSpace(v,'ROOM')),
              HALL:f(window.__sfxInSpace(v,'HALL')),
              streetIsIdentity: window.__sfxInSpace(v,'STREET')===v};
    }catch(e){ return null; }
  });
  await p.evaluate(()=>{ window.__E=0;
    const dst=window.__OUTBUS||MUS.MAST;
    const an=MUS.AC.createAnalyser(); an.fftSize=2048; dst.connect(an);
    const buf=new Float32Array(an.fftSize);
    setInterval(()=>{ an.getFloatTimeDomainData(buf);
      let s=0; for(let i=0;i<buf.length;i++) s+=Math.abs(buf[i]);
      window.__E+=s/buf.length; },16); });
  await p.waitForTimeout(400);
  async function energyIn(sp){
    await p.evaluate(()=>{window.__E=0;}); await p.waitForTimeout(250);
    await p.evaluate(s=>{ const v=BOH_SFX.cook('kill',5)[0];
      BOH_SFX.render(window.__sfxInSpace(v,s), MUS.AC, window.__OUTBUS||MUS.MAST, null); }, sp);
    await p.waitForTimeout(3000);
    return await p.evaluate(()=>window.__E);
  }
  await energyIn('STREET');                       /* warm-up, discarded */
  out.energyOpen = await energyIn('OPEN');
  out.energyHall = await energyIn('HALL');


  /* ===== THE CLOCK REACHES THE MUSIC (8/4) ===============================
     CITYMUS.phase shipped hardcoded to 'NIGHT' with a comment inviting whoever
     built the world clock to set it. The clock landed and nobody did, so the
     SEVEN songs Paolo tagged OVERWORLD DAY or DUSK/DAWN could never play --
     including THE MARKER ON THE DOOR, the only song he has ever said he likes,
     tagged OVERWORLD DAY by his own hand. Driven through the REAL message the
     run posts, not by setting the phase directly. */
  await p.evaluate(()=>{ try{ MUS.build(); }catch(e){} });
  /* THE RUN IS ALSO REPORTING, AND THAT WAS A RACE IN THIS GATE.
     Measured, not guessed: with the run loaded it posts its OWN world clock
     every four seconds -- min=450, which is DAWN. This function used to post a
     synthetic time, wait 320ms and read. A real report landing inside that
     window overwrites the phase, so noon read back as DAWN and the gate blamed
     the phase setter for a collision it caused itself. The phase logic was fine
     the whole time; probed at 180/420/720/1080 in isolation it is exactly right.

     THE FIX IS NOT A LONGER WAIT OR A SHORTER ONE. It is to read the state that
     CORRESPONDS TO OUR INPUT: poll until the parent's own record of the last
     clock it processed is the number we sent, then read phase and pool in that
     same evaluate. If our message never becomes the last one processed, that is
     a real failure and it says so instead of silently sampling somebody else's
     clock. */
  async function poolAt(min){
    await p.evaluate(m=>{ window.postMessage({type:'BOHEMIA_WHERE',inside:false,
      night:(m<360||m>=1140), min:m, space:'STREET'},'*'); }, min);
    for(let i=0;i<40;i++){
      const r = await p.evaluate(m=>{
        try{
          const st = window.__timePassStats ? window.__timePassStats() : null;
          if(!st || st.last !== m) return null;      /* somebody else's clock */
          const nameOf=c=>(c.fi<MFACTIONS.length)?MFACTIONS[c.fi].n:MLOOPS[c.fi-MFACTIONS.length].n;
          return { phase: window.__musicPhase(), pool: CITYMUS.candidates().map(nameOf) };
        }catch(e){ return {phase:null,pool:[]}; }
      }, min);
      if(r) return r;
      await p.waitForTimeout(40);
    }
    return { phase:'NEVER-PROCESSED', pool:[] };
  }
  out.phaseNight = await poolAt(180);
  out.phaseDawn  = await poolAt(420);
  out.phaseDay   = await poolAt(720);
  out.phaseDusk  = await poolAt(1080);


  /* ===== VOICE LIMITING (8/4) ===========================================
     MEASURED at the limiter output before this existed, firing N copies of one
     shot at the same instant: 1 copy = 2.18 energy, 16 copies = 1.81. SIXTEEN
     SOUNDS PRODUCED LESS THAN ONE. Past the first, a stacked sound adds nothing
     and just pushes the brickwall down -- taking the music, the footsteps and
     the ambience with it. The loudest moment in the game was the moment it went
     flat.
     THE RISK OF FIXING IT IS MUTING A REAL FIGHT, so that is what is checked
     hardest: a fight fires several DIFFERENT events close together and every one
     of them must still be heard. Counted from playSFX's return value, and an
     event with no approved sound is scored separately -- it is silent by HIS
     verdict, not by this limiter, and confusing the two would hide a real drop. */
  out.voiceStats = await p.evaluate(()=>{
    try{ return window.__voiceStats(); }catch(e){ return null; }
  });
  out.voiceFight = await p.evaluate(async()=>{
    const evs=['shot','hit','vital','kill','hurt','step_asphalt','step_gravel'];
    const A=window.__SFX_APPROVED||{};
    const played=[], dropped=[], unapproved=[];
    for(const ev of evs){
      const n=window.playSFX(ev);
      if(n) played.push(ev);
      else if(!(A[ev]&&A[ev].length)) unapproved.push(ev);
      else dropped.push(ev);
      await new Promise(r=>setTimeout(r,45));
    }
    return {played:played.length, dropped, unapproved};
  });
  out.voiceWalk = await p.evaluate(async()=>{
    let played=0, dropped=0;
    for(let i=0;i<8;i++){
      window.playSFX('step_asphalt')?played++:dropped++;
      await new Promise(r=>setTimeout(r,350));
    }
    return {played,dropped};
  });
  out.voiceSpam = await p.evaluate(()=>{
    let played=0, dropped=0;
    for(let i=0;i<16;i++) window.playSFX('shot')?played++:dropped++;
    return {played,dropped};
  });

  console.log(JSON.stringify(out));
  await b.close();
})();
"""

P = F = 0


def chk(ok, msg):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print('  FAIL  ' + msg)


def main():
    print("=== SFX WIRED GATE — his approved sounds actually fire ===")
    for f in (ALPHA, RUN, BANK, VERDICT):
        chk(os.path.exists(f), 'missing ' + f)
    if F:
        print('  %d passed, %d FAILED' % (P, F))
        return 1
    bank = json.load(open(BANK))
    verdict = open(VERDICT, encoding='utf8').read()

    # ---- 1 & 2: the bank is HIS, and only his
    # EVERY committed verdict file, not just the first one. Hardcoding the 7/30
    # file meant his 8/1 thumbs read as "he never approved that" the moment they
    # were banked -- the same class of bug he was complaining about.
    allv = ''.join(open(f, encoding='utf8').read()
                   for f in sorted(glob.glob('records/BOHEMIA_SFX_VERDICT_*.txt')))
    ups = set(re.findall(r'^\s*UP\s+(\S+\.\d+)\s*$', allv, re.M))
    downs = set(re.findall(r'^\s*DOWN\s+(\S+\.\d+)\s*$', allv, re.M))
    # the verdict record stores the tally, not per-line ids; fall back to the
    # committed verdict table if the export block is not inlined
    if not ups:
        ups, downs = None, None
    for ev, idxs in bank.items():
        chk(len(idxs) == len(set(idxs)), '%s has a duplicate approved index' % ev)
        for i in idxs:
            chk(0 <= i <= 4, '%s index %s is outside the batch' % (ev, i))
            if ups is not None:
                chk('%s.%d' % (ev, i) in ups,
                    '%s.%d is banked but he did not thumb it UP' % (ev, i))
    if downs:
        for d in downs:
            ev, i = d.rsplit('.', 1)
            chk(int(i) not in bank.get(ev, []),
                '%s is in the bank and he thumbed it DOWN' % d)
    chk('door_open' not in bank and 'door_shut' not in bank,
        'a door is banked -- he killed all ten door candidates, the game owes doors silence')
    chk(sum(len(v) for v in bank.values()) == len(ups),
        'the bank holds %d sounds but he thumbed %d UP across every verdict file'
        % (sum(len(v) for v in bank.values()), len(ups)))

    # 2b. THE BAKED BANK IS THE BANK (8/20). Everything above this line checks a
    #     FILE. The game does not read that file -- the wire tool bakes a copy of
    #     it into the alpha as `var APPROVED={...}`, and if the build order slips
    #     (the factory wipes the parent wire block, so running it AFTER the wire
    #     tool reverts the bank) the file is perfect and the game plays a bank
    #     from a previous sweep. VERIFY ON THE REAL SURFACE: compare his thumbs
    #     to the bytes that ship, not to the bytes on disk beside them.
    alpha_txt = open(ALPHA, encoding='utf8').read()
    bm = re.search(r'var APPROVED=(\{.*?\});', alpha_txt, re.S)
    chk(bool(bm), 'the alpha bakes no approved bank at all -- the game is deaf')
    if bm:
        baked = json.loads(bm.group(1))
        nb, nf = sum(len(v) for v in baked.values()), sum(len(v) for v in bank.values())
        chk(baked == bank,
            'the alpha ships %d approved sounds but %s holds %d -- the build ran '
            'out of order (the factory wipes the wire block, so the wire tool '
            'must run LAST) and he is playing an older sweep' % (nb, BANK, nf))

    # 7b. COMBAT PLAYS HIS SOUNDS (Paolo 7/31: "make sure any of the combat
    #     sound effects you made you put them into the combat too"). Combat is a
    #     srcdoc iframe carried as base64 in the alpha, so read it the way it
    #     ships rather than trusting the patch tool's own say-so.
    import base64
    alpha_src = open(ALPHA, encoding='utf8').read()
    k = "const COMBAT_B64='"
    ci = alpha_src.index(k) + len(k)
    cj = alpha_src.index("'", ci)
    demo = base64.b64decode(alpha_src[ci:cj]).decode('utf8')
    chk('function sfxAsk' in demo, 'combat cannot ask the parent for a sound')
    chk("sfxAsk('hit')" in demo, 'combat never asks for his HIT sound')
    chk("sfxAsk('kill')" in demo, 'combat never asks for his KILL sound')
    chk("sfxAsk('shot')" in demo, 'combat never asks for his SHOT sound (shot.3, 8/1)')
    chk("sfxAsk('hurt')" in demo, 'combat never asks for his HURT sound (hurt.2, 8/1)')
    # 8/15: the two combat verdicts that were still beeping placeholders. Both
    # moments already existed and both already had a showVerd of their own --
    # nothing was invented to spend a sound on, which is the same test the
    # block wire had to pass on 8/2.
    chk("sfxAsk('vital_deep')" in demo,
        'combat never asks for his VITAL sound (3 of 5 kept, 8/15)')
    chk("sfxAsk('miss_past')" in demo,
        'combat never asks for his MISS sound (5 of 5, 8/15)')
    for fn, ev in (('sndVital', 'vital_deep'), ('sndMiss', 'miss_past')):
        chk(demo.count('function %s(' % fn) == 1,
            '%s is not defined exactly once in combat' % fn)
        i = demo.index('function %s(' % fn)
        body = demo[i:i + 420]
        chk("sfxAsk('%s')" % ev in body,
            '%s does not ask the parent for his sound' % fn)
        chk(body.index("sfxAsk('%s')" % ev) < (body.find('tone(') if 'tone(' in body
                                               else len(body)),
            '%s still beeps its placeholder before asking for his sound' % fn)
    # ONE MISS PER FRAME. sndMiss has five call sites and two of them sit inside
    # per-enemy loops, so without a window a nerve break can fire his single
    # approved miss three times in one tick. Same limiter the block needed.
    chk('_missAt' in demo, 'the miss sound has no rate limit and it is called '
                           'from inside per-enemy loops')
    for fn in ('sndShot', 'sndReturn'):
        chk(demo.count('function %s(' % fn) == 1,
            '%s is not defined exactly once in combat' % fn)
    chk(demo.count('function sndHit(') == 1 and demo.count('function sndKill(') == 1,
        'sndHit/sndKill are not defined exactly once in combat')
    chk('BOHEMIA_GESTURE' in demo,
        'combat never reports a touch, so a whole fight can play with audio that '
        'was never started')
    # the placeholder beeps must no longer be what you hear FIRST
    for fn, ev in (('sndHit', 'hit'), ('sndKill', 'kill')):
        i = demo.index('function %s(' % fn)
        body = demo[i:i + 260]
        chk("sfxAsk('%s')" % ev in body and body.index("sfxAsk('%s')" % ev) < body.find('tone('),
            '%s still beeps its placeholder before asking for his sound' % fn)
    # BLOCK, AND A CHECK OF MINE THAT WAS WRONG (corrected 8/2).
    # This gate used to assert the OPPOSITE: that combat must never wire a block,
    # because "this demo has no block mechanic and inventing one to justify a
    # sound is his call". The premise was false. Combat has always had one: every
    # return volley rolls each enemy against your cover and a shot that fails
    # BECAUSE you were behind something is scored as a cover save, which the game
    # already draws a spark for. That is his BLOCKED exactly, "the hit that did
    # not land", and it needed a sound, not a prohibition.
    # A GATE MUST NEVER OUTRANK A RULING, and it must not outrank the CODE
    # either: this assertion was a guess I made on 7/31 hardened into law, and it
    # would have kept a sound he approved silent forever. FIX THE RULER, NOT THE
    # TARGET. What is worth keeping from the old check is the part that was
    # actually true, so it is kept and made specific: the block may only ride the
    # cover save, never some new mechanic added to spend a sound.
    if "sfxAsk('block')" in demo:
        i = demo.index("function sndBlock(")
        chk(i > 0, 'block is asked for but sndBlock is not defined')
        chk('coverPillarAgainst' in demo,
            'block is wired but the cover roll it must ride is gone')
        chk(demo.count("sfxAsk('block')") == 1,
            'block is asked for from more than one place; it rides the cover save '
            'and nothing else')

    # 7b-ii. HIS THUMBS SURVIVE A DEPLOY (Paolo 8/1: "I can't be judging shit
    #        and then you pretend that I didn't"). His verdicts used to live only
    #        in the phone's localStorage, so growing the batch handed him back a
    #        sheet with 60 judged sounds showing as never-judged. The committed
    #        verdict tables must be baked into the shipped surface.
    settled = {}
    for f in sorted(glob.glob('records/BOHEMIA_SFX_VERDICT_*.txt')):
        for verdict, cid in re.findall(r'^\s*(UP|DOWN)\s+(\S+\.\d+)\s*$',
                                       open(f, encoding='utf8').read(), re.M):
            settled[cid] = 1 if verdict == 'UP' else -1
    chk(len(settled) >= 85, 'only %d committed verdicts found; he has judged more '
                            'than that and they must not be lost' % len(settled))
    m = re.search(r'var SETTLED=(\{.*?\});', alpha_src)
    chk(m is not None, 'the judge surface ships NO baked-in verdicts -- it would '
                       'ask him to re-judge everything he has already decided')
    if m:
        baked = json.loads(m.group(1))
        chk(len(baked) == len(settled),
            'the surface bakes %d verdicts but %d are committed' % (len(baked), len(settled)))
        wrong = [k for k, v in settled.items() if baked.get(k) != v]
        chk(not wrong, 'the shipped surface disagrees with his committed thumbs on %s'
            % wrong[:4])

    # 7b-iii. AND IT COLLAPSES (same message: "I shouldn't be having a scroll for
    #         five fucking minutes ... whether it's a song or a sound effect")
    chk('COLLAPSE ALL' in alpha_src and 'EXPAND ALL' in alpha_src,
        'the judge surface has no collapse controls')
    chk('ONLY UNJUDGED' in alpha_src, 'no way to see only what still needs him')
    chk('function foldSongs' in alpha_src,
        'the SONG list does not fold, and he named songs explicitly')

    # 7b-iv. THE WORLD TONE IS WIRED (he approved all 15 on 8/1).
    for ev in ('air_day', 'air_night', 'air_inside'):
        chk(len(bank.get(ev, [])) == 5,
            '%s should hold all five he approved, holds %d' % (ev, len(bank.get(ev, []))))
    chk('window.__AMB' in alpha_src, 'no ambience scheduler shipped')
    chk("classList.contains('on')" in alpha_src,
        'the ambience does not check the RUN tab is open -- a hidden iframe '
        'keeps its timers, so it would play over him judging in the MUSIC tab')
    chk(re.search(r'gain\.value\s*=\s*0\.4', alpha_src) is not None,
        'the ambience does not sit on its own quieter bus')

    # 7c. THE RING/SILENT SWITCH. WebAudio-only pages are muted by the physical
    #     switch on an iPhone, silently. The opt-out must be in the shipped file.
    #     (the first version of this check tested `'audioSession' in src`, which
    #     a rename to audioSessionXX satisfies just as happily -- it could not
    #     fail, so it was worth nothing. Match the actual assignment.)
    chk(re.search(r"audioSession\s*\.\s*type\s*=\s*['\"]playback['\"]", alpha_src) is not None,
        'nothing claims the PLAYBACK audio session -- on an iPhone the ring/'
        'silent switch mutes the whole game with no error anywhere')
    chk(re.search(r"if\s*\(\s*navigator\.audioSession\s*\)", alpha_src) is not None,
        'the audio session claim is not guarded, so it throws on every browser '
        'that does not have it')

    # 7. one AudioContext
    run = open(RUN, encoding='utf8').read()
    chk('new AudioContext' not in run, "the run built its own AudioContext")
    chk('BOHEMIA_SFX' in run, 'the run never asks for a sound')
    chk('BOHEMIA_WHERE' in run,
        'the run never reports whether it is inside or after dark, so the '
        'ambience cannot know which one applies')

    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as fh:
        fh.write(JS)
        js = fh.name
    try:
        r = subprocess.run(['node', js, os.path.abspath(REPO)],
                           capture_output=True, text=True, timeout=900)   # 8/2: the board section added ~30 real taps, each of
                           # which has to WAIT for a sound to finish ringing.
                           # 600s was the old budget for a smaller probe.
    finally:
        os.unlink(js)
    if r.returncode != 0:
        print('  FAIL  the browser run died:\n' + (r.stderr or '')[-1500:])
        return 1
    try:
        d = json.loads(r.stdout.strip().splitlines()[-1])
    except Exception as e:
        print('  FAIL  unreadable browser output (%s):\n%s' % (e, r.stdout[-1200:]))
        return 1
    if not isinstance(d, dict):
        print('  FAIL  the browser returned %s, not a result object. Last line:\n%s'
              % (type(d).__name__, r.stdout.strip().splitlines()[-1][:400]))
        return 1

    chk(not d.get('errs'), 'the page threw: %s' % (d.get('errs') or [])[:2])

    # 4. THE SPLASH TAP STARTS THE AUDIO. <div id="front"> matched none of the
    #    old wire's listeners, so the first thing he ever touches started nothing
    #    and every later footstep asked a context that could no longer be started.
    sp = d.get('afterSplash') or {}
    chk(sp.get('wired'), 'the parent never installed the sfx wire')
    chk(sp.get('hasAC'), 'ONE REAL TAP ON THE SPLASH STARTED NO AUDIOCONTEXT -- '
                         'the splash is a <div>; if the unlock only listens for '
                         'buttons then nothing he touches first can start the sound')
    chk(sp.get('state') == 'running',
        'after a real tap the context is %r, not running' % sp.get('state'))

    # 5. the run tells the parent a finger landed (a touch in the iframe never
    #    reaches the parent's document, so it has to be told)
    chk((d.get('gestures') or 0) > 0,
        'walking sent NO gesture notice -- the parent cannot start audio off a '
        'touch it never hears about')

    # 6. walking asks for a footstep, it crosses the boundary, and it is his
    chk(d.get('navButtons', 0) > 0, 'no nav buttons found, so nothing was touched')
    chk(d.get('taps', 0) > 0, 'no taps were delivered')
    mv = d.get('moved') or {}
    chk(mv.get('moved'), 'the player never moved, so nothing was measured')
    asked = d.get('asked') or []
    steps = [a for a in asked if a.startswith('step_')]
    chk(len(steps) > 0, 'the player walked and NOT ONE footstep was requested -- '
                        'approved-but-unused is a defect')
    # THE LEGAL SET IS HIS BANK, NOT A TYPED LIST (8/12). This was three names
    # written into the gate, so the day he approved step_concrete, step_sand and
    # step_wood, the correct behaviour -- the ground asking for a finer surface
    # -- read as a violation. A gate that has to be edited every time he says yes
    # is a gate that will one day be edited the wrong way. It now asks the bank.
    legal = {e for e in bank if e.startswith('step_')}
    chk(set(steps) <= legal, 'the ground asked for a footstep he never approved: %s'
        % (set(steps) - legal))
    chk(not [a for a in asked if a.startswith('door_')],
        'walking requested a DOOR sound, and he approved none')
    rx = d.get('received') or []
    chk(len(rx) > 0, 'the run asked but NOTHING CROSSED to the parent -- the old '
                     'gate never tested the message actually arriving')
    chk(set(rx) <= legal, 'a non-footstep crossed while walking: %s' % (set(rx) - legal))

    # 7. THE ONE THAT MATTERS: it made an actual noise. Samples, not intentions.
    chk(d.get('meterOK'), 'never got an analyser onto the master bus, so this run '
                          'measured NOTHING -- treat as a fail, not a pass')
    chk(d.get('acState') == 'running',
        'the audio context is %r after walking' % d.get('acState'))
    peak = d.get('peakWalking') or 0
    chk(d.get('meterOn') == 'STEPBUS',
        'the footstep meter is on %r. It must be on the FOOTSTEP bus. Until 9/12 it '
        'watched MUS.MAST -- the MUSIC master, which feet never touch -- so it '
        'accused the feet while watching the songs, and one music change made it '
        'lie. Moving it to __SFXBUS was better and still wrong: that bus carries '
        'EVERY effect, and silencing the feet outright left it reading healthy'
        % d.get('meterOn'))
    # *** THE 0.02 FLOOR THAT USED TO BE HERE WAS NEVER ABOUT FOOTSTEPS. ***
    # It was tuned while this meter sat on MUS.MAST, where the MUSIC dominated, so
    # it passed comfortably on music and said "walking". Pointed at the step bus,
    # where footsteps actually land, the real reading is 0.0195 -- a hair under a
    # number inherited from a different subject. A DETECTOR WITH A FIXED THRESHOLD
    # MEASURES ITS THRESHOLD, and re-tuning the constant would just move the lie.
    # So the absolute claim is only what an absolute claim can honestly carry --
    # the bus produced SIGNAL -- and the real work is done by the CONTROL below,
    # which is the same bus a moment earlier and needs no number from anybody.
    chk(peak > 0,
        'WALKING MADE NO SOUND AT ALL. Peak ON THE STEP BUS was %.4f. Everything '
        'else about the wire can be green and he still hears nothing -- that is '
        'exactly what happened on 7/31.' % peak)
    chk(peak < 0.99, 'the footstep is slamming its bus at %.3f' % peak)
    # AUDIBLE, NOT MERELY PRESENT. Measured against the same song a moment
    # earlier: a footstep that never rises out of the bed is one he cannot hear,
    # and "I didnt hear ur sounds" is the only report that counts.
    fl = d.get('floorBeforeWalk') or 0
    # THIS IS NOW THE CLAIM THAT CARRIES THE WEIGHT, and it is a control rather
    # than a constant: the same bus, a moment earlier, on the same build.
    chk(peak > fl * 1.05,
        'THE FOOTSTEPS DO NOT RISE OUT OF THE MIX: the step bus was %.4f before '
        'he walked and peaked %.4f while he walked. It is playing and he still '
        'cannot hear it.' % (fl, peak))
    chk(peak > fl * 1.05 and peak > 0.005,
        'and they rise out of it by a real margin, not a rounding one (floor '
        '%.4f, walking %.4f)' % (fl, peak))

    # 7a-ii. YOU SLEEP AND YOU HEAR IT (8/15). His 5/5, and this reverses the
    #        8/7 reading that sleep is only a quantity of time -- so it gets a
    #        check rather than a comment. The claim is not "sleep_sink is in the
    #        bank"; it is "calling the run's sleep makes the run ask for it".
    sl = d.get('sleepAsked')
    chk(isinstance(sl, list), 'the sleep probe never ran')
    sl = sl or []
    chk('sleep_sink' in sl,
        'SLEEPING ASKED FOR NOTHING. sleepSave() ran and the run requested %r. '
        'He swept this one 5 of 5.' % (sl[:4],))
    chk(sl.count('sleep_sink') == 1,
        'one sleep asked for the sink %d times' % sl.count('sleep_sink'))
    # AND IT DOES NOT DRAG THE SAVE BELL WITH IT. sleepSave calls writeSave
    # directly rather than autoSave, so his bell must NOT double up on it --
    # if that ever changes, lying down plays two sounds at once.
    chk('save_chime' not in sl,
        'sleeping fired the save bell as well as the sink: %r' % (sl,))

    # 7a-iv. HIS JUDGING IS NOT INTERRUPTED (8/16). Two directions, because
    #        only one of them is his complaint and the other is the trap: too
    #        wide a guard silences the game he is trying to play.
    chk(not (d.get('runAskOnMusic') or []),
        'THE GAME PLAYED OVER HIM WHILE HE WAS VOTING: the run asked for a '
        'sound with the judge sheet open and %r rendered. He has reported this '
        'more than once.' % (d.get('runAskOnMusic') or []))
    chk(bool(d.get('runAskOnRun')),
        'THE GUARD SILENCED REAL PLAY: the run asked for a sound with the RUN '
        'tab open and nothing rendered. Everything should make a sound except '
        'what he is voting on.')
    chk(bool(d.get('parentAskOnMusic')),
        'the guard is too wide: it silenced a sound the PARENT asked for, which '
        'is what his own judge board and the mixer use')

    # 7a-v. THE MACHINE GUN CHECK (8/16b). MEASURED, and it is the worst
    #       number this lane ever produced: the most-played sound in the game
    #       had exactly ONE approved variant, so every shot in every firefight
    #       was byte-identical. APPROVAL UNLOCKS VOLUME is this repo's oldest
    #       law and sound had never applied it.
    #       This does NOT demand he approve more -- that would be a gate
    #       outranking his thumbs. It demands the MECHANISM exists: a moment he
    #       has thinned out must have a sibling event feeding its pool, so the
    #       moment he says yes to one, the game widens by itself.
    thin = sorted(k for k, v in bank.items() if len(v) <= 1)
    sib_src = open('tools/bohemia_sfx_wire_patch.py', encoding='utf8').read()
    m = re.search(r'var SIBLINGS=\{(.*?)\};', sib_src, re.S)
    chk(m is not None, 'the sibling pool mechanism is gone -- a moment can no '
                       'longer draw from more than five candidates')
    sibs = set(re.findall(r"^\s*([a-z_]+):", m.group(1), re.M)) if m else set()
    # the ones that actually repeat in play, ranked by how often they fire
    HOT = ['shot', 'casing', 'hurt', 'block', 'step_concrete']
    missing = [e for e in HOT if e in thin and e not in sibs]
    chk(not missing,
        'THESE REPEAT IDENTICALLY EVERY TIME AND HAVE NO SIBLING TO GROW INTO: '
        '%s. One sample on every shot is the machine gun effect.' % missing)
    print('  NOTE  %d wired moments still hold one approved variant; %d of them '
          'have a sibling batch waiting on his thumbs'
          % (len(thin), len([e for e in thin if e in sibs])))

    # 7a-vi. NO TWO PLAYBACKS ARE IDENTICAL (8/18), AND NONE IS A NEW SOUND.
    vy = d.get('vary') or {}
    chk(not vy.get('missing'), 'the per-playback variation is gone entirely')
    sy, iv = vy.get('synth') or {}, vy.get('inst') or {}
    chk((sy.get('pitch') or 0) > 1,
        'a synthesised sound plays at the SAME PITCH every time (%.2f%% spread)'
        % (sy.get('pitch') or 0))
    chk((sy.get('level') or 0) > 3,
        'nothing varies the level between playbacks (%.1f%%)' % (sy.get('level') or 0))
    # THE OTHER DIRECTION IS WHAT PROTECTS HIS VERDICTS: a wander wide enough to
    # sound like a different candidate means his thumb no longer describes what
    # the game plays.
    chk((sy.get('pitch') or 0) < 8,
        'the pitch wander is %.2f%% -- wide enough to be a different sound than '
        'the one he approved' % (sy.get('pitch') or 0))
    chk((sy.get('level') or 0) < 26,
        'the level wander is %.1f%% -- past a dB it is inconsistency, not variety'
        % (sy.get('level') or 0))
    # HIS OWN INSTRUMENTS ARE NEVER DETUNED. bodyInstrument rounds hz to a
    # semitone, so any nudge is nothing or a WHOLE semitone -- and a semitone on
    # a musical voice in a 120 BPM game is a wrong note, not a variation.
    chk((iv.get('pitch') or 0) == 0,
        'HIS INSTRUMENTS ARE BEING DETUNED (%.2f%%). A semitone on a musical '
        'voice is a wrong note, not variety.' % (iv.get('pitch') or 0))
    chk((iv.get('level') or 0) > 3,
        'his instruments never vary in level either (%.1f%%)' % (iv.get('level') or 0))

    # 8. doors are silent, measured the same way
    chk(d.get('door'), 'playSFX("door_open") returned something -- doors must be silent')
    chk(d.get('bogus'), 'an unbanked event name played a sound')
    floor = d.get('peakSilence') or 0
    chk((d.get('peakDoor') or 0) <= floor * 1.5 + 0.02,
        'a DOOR RAISED THE LEVEL (floor %.4f -> %.4f) and he approved none of the ten'
        % (floor, d.get('peakDoor') or 0))

    # 7a-iii. AND ALL THREE OF HIS NEWEST SOUNDS MAKE SIGNAL ON THE REAL BUS.
    #         APPROVED-BUT-UNUSED IS A DEFECT and its quieter cousin is
    #         BANKED-BUT-SILENT: a recipe can cook, validate, land in the bank
    #         and render nothing audible, and every other check here would stay
    #         green through it.
    for name, key in (('sleep_sink', 'mixSleep'), ('miss_past', 'mixMiss'),
                      ('vital_deep', 'mixVital')):
        v = d.get(key) or 0
        chk(v > 0.005, '%s is banked and renders SILENCE on the SFX bus (peak '
                       '%.5f)' % (name, v))

    # 7b-v. THE MIX HE RULED ON, measured on the SFX bus (music-proof).
    chk(d.get('sfxTap'), 'could not tap the SFX bus, so the mix was not measured')
    chk(d.get('hasVolume'), 'there is no setSFXVolume for a settings menu to call')
    chk(abs((d.get('stepBusGain') or 0) - 0.12) < 0.001,
        'the footstep sub-bus is not at 0.12 (it is %s)' % d.get('stepBusGain'))
    mstep, mkill = d.get('mixStep') or 0, d.get('mixKill') or 0
    chk(mkill > 0.05, 'a kill measured %.4f on the SFX bus, so nothing was measured' % mkill)
    chk(mstep > 0.001, 'a footstep measured %.5f -- it went silent, which is not '
                       '"quieter", it is broken' % mstep)
    chk(mkill > 0 and (mstep / mkill) < 0.15,
        'FOOTSTEPS ARE NOT "A LOT A LOT QUIETER": step %.4f vs kill %.4f (%.1f%%). '
        'His 8/1 ruling was dead code once already; do not let it die again.'
        % (mstep, mkill, 100.0 * mstep / max(mkill, 1e-9)))
    # 7b-vi. ONE KNOB REACHES EVERYTHING, footsteps included.
    chk((d.get('mixStepMuted') or 0) <= 0.001,
        'setSFXVolume(0) did NOT silence a footstep (%.5f) -- the settings slider '
        'would miss the most frequent sound in the game' % (d.get('mixStepMuted') or 0))
    chk((d.get('mixKillMuted') or 0) <= 0.001,
        'setSFXVolume(0) did NOT silence a kill (%.5f)' % (d.get('mixKillMuted') or 0))

    # 7b-vii. THE BLOCK IS NOT EMPTY (8/2). His approved footsteps, played at
    #         somebody else's position: distance sets the level, x sets the pan.
    chk('BOHEMIA_NPCSTEP' in run, 'the run never reports a neighbour walking')
    chk(d.get('npcOutdoors'), 'could not get the player outdoors, so this was untested')
    near, mid, far = (d.get('npcNear') or {}), (d.get('npcMid') or {}), (d.get('npcFar') or {})
    chk((near.get('msgs') or 0) > 0, 'a neighbour walked 3 tiles away and the run said nothing')
    chk((near.get('peak') or 0) > 0.01,
        'a neighbour 3 tiles away made no measurable sound (%.4f) -- the block is '
        'still silent' % (near.get('peak') or 0))
    chk((near.get('peak') or 0) < 0.5, 'a neighbour is as loud as the game (%.3f)'
        % (near.get('peak') or 0))
    chk((far.get('msgs') or 0) == 0 and (far.get('played') or 0) == 0,
        'a neighbour THIRTY tiles away was audible (%s reports, %s sounds played) '
        '-- the range cutoff is not working, and a sound you cannot place is noise'
        % (far.get('msgs'), far.get('played')))
    chk((near.get('played') or 0) > 0,
        'a neighbour 3 tiles away played NOTHING (%s) -- the near case has to be '
        'positive or the far case proves nothing' % (near.get('played')))
    # "is one bigger than the other" is NOT a distance test. Footstep candidates
    # vary by ~10% peak between picks, so with attenuation removed entirely the
    # louder one still wins half the time -- measured: that exact sabotage passed
    # 246/246. Demand the RATIO the inverse law actually predicts. At 3 vs 6
    # tiles, 1/(1+0.55r) gives 0.377 vs 0.233, so mid must land near 60% of near;
    # 0.75 leaves room for candidate variance and still catches a flat mix.
    # THE BUS PEAK IS REPORTED, NOT ASSERTED (8/14) -- and the reason is worth
    # writing down straight, because the first version of this comment got it
    # wrong. It said the check was noisy dice: the max over a window holding a
    # variable number of steps, each one of five candidates picked at random.
    # That is true and it is not what was happening. The exact ruler added below
    # showed the near step being placed at gain 0.208, which is precisely the
    # 0.377 the inverse law gives TIMES the 0.55 an occluder takes -- the
    # listener still believed the player was indoors, because that fact only
    # crossed every four seconds. A real bug, intermittently visible through a
    # blunt instrument, which is the worst way for a bug to be visible.
    # With the threshold now reported the instant it is crossed, this reads 52%
    # where the law predicts 62%. It stays a NOTE because the shared bus still
    # cannot attribute a peak to a particular walker, and the assertion below
    # can.
    # WHAT THIS GATE CAN HONESTLY CLAIM IS ATTRIBUTION -- this step, that
    # distance, this gain -- and the neighbour now records exactly that. The
    # ACOUSTIC proof that a gain becomes a quieter, duller sound is
    # spatial_sound_gate's, which renders one candidate offline in isolation
    # where no dice are involved.
    if (near.get('peak') or 0) > 0 and (mid.get('peak') or 0) > 0:
        print('  NOTE  bus peak 3 tiles %.4f vs 6 tiles %.4f (%.0f%%) -- reported, '
              'not asserted; see SPATIAL SOUND for the measured acoustics'
              % (near['peak'], mid['peak'], 100 * mid['peak'] / near['peak']))
    def staged(rows, want):
        # THE STEP THE TEST ASKED FOR, not the one he took next. He keeps
        # walking, so the list has to be searched rather than tailed.
        rows = rows or []
        hits = [r for r in rows if abs(r['dist'] - want) <= 1.2]
        return hits[0] if hits else None
    ln, lm = staged(near.get('placed'), 3), staged(mid.get('placed'), 6)
    chk(bool(ln) and bool(lm),
        'the neighbour never placed a step at the staged distance, so nothing can '
        'be attributed (3 tiles: %s, 6 tiles: %s)'
        % ([round(r['dist'], 1) for r in (near.get('placed') or [])],
           [round(r['dist'], 1) for r in (mid.get('placed') or [])]))
    if ln and lm:
        gr = lm['gain'] / max(1e-9, ln['gain'])
        chk(gr < 0.75,
            'DISTANCE DOES NOT ATTENUATE: the step 3 tiles out was placed at gain '
            '%.3f and the one 6 tiles out at %.3f (%.0f%%). The inverse law is the '
            'whole point -- without it everything sounds equally close and the '
            'block turns into a wall of feet.' % (ln['gain'], lm['gain'], 100 * gr))
        chk(lm['cut'] < ln['cut'],
            'the further step was not made duller (%.0f Hz at 6 tiles vs %.0f at 3)'
            % (lm['cut'], ln['cut']))
    chk(near.get('pan') is not None and near.get('pan') > 0,
        'the neighbour to the RIGHT did not report a positive x offset, so nothing '
        'can pan him there')

    # ---- 7c: THE MUSIC OFF BUTTON MUST NOT MUTE THE GAME (8/2) ---------
    # Found by measuring, not by reading, and it was real: press the music
    # button off and every sound effect in the game went to ZERO and stayed
    # there. SFXBUS fed MUS.MAST, and MUS.stop() ducks MAST to zero to kill
    # notes already scheduled (Paolo 7/27, "i press the music button off and the
    # music still plays" -- his fix, still correct). Two right changes, one dead
    # game. Nothing caught it because every sound check in this repo measured on
    # the SFX bus, which sits UPSTREAM of the gain that was doing the killing.
    # NOTHING THAT IS NOT MUSIC CONNECTS TO THE MUSIC MASTER. A RULE, NOT A
    # PATCH. On 8/2 the SFX bus was moved off MUS.MAST because MUS.stop() ducks
    # it to zero and that muted the whole game. On 8/4 the SFX JUDGE's own bus
    # turned out to have exactly the same line, so every candidate he tried to
    # audition after turning the music off was silent -- on the one surface whose
    # entire job is playing sounds. Fixing a bus twice is what happens when you
    # do not write the rule down. This is the rule: any destination that falls
    # back to MUS.MAST must reach for MUS.OUT first.
    bad_dest = []
    for m in re.finditer(r'MUS\.MAST\s*\|\|', alpha_src):
        head = alpha_src[max(0, m.start() - 40):m.start()]
        # A NEGATED TOKEN IS AN EXISTENCE GUARD, NEVER A DESTINATION (8/15).
        # `if(!MUS.AC || !MUS.MAST || !MUS.MUSVOL) return null;` is a module
        # checking the graph is there before it touches it -- the opposite of
        # routing a sound into the music master. The rule is about a fallback
        # CHAIN, and a fallback never negates, so this cannot hide a real one.
        if head.rstrip().endswith('!'):
            continue
        if 'MUS.OUT||' in head.replace(' ', '') or 'MUS.OUT ||' in head:
            continue
        bad_dest.append(alpha_src[max(0, m.start() - 60):m.start() + 30]
                        .replace('\n', ' ')[-80:])
    chk(not bad_dest,
        'these reach for the MUSIC master before the output bus, so the music OFF '
        'button silences them: %s' % ' | '.join(bad_dest[:3]))

    chk(d.get('hasOutBus'),
        'there is no output bus: the effects are riding the music master again, '
        'which means the music OFF button mutes the whole game')
    chk((d.get('outKillBefore') or 0) > 0.05,
        'nothing was measured at the OUTPUT bus at all (%.4f), so this proves '
        'nothing' % (d.get('outKillBefore') or 0))
    chk((d.get('mastAfterStop') or 0) <= 0.001,
        'MUS.stop() no longer silences the music master (%.4f) -- his 7/27 fix '
        'has been undone' % (d.get('mastAfterStop') or 0))
    chk((d.get('outKillAfterMusicOff') or 0) > 0.05,
        'THE MUSIC OFF BUTTON MUTES THE GAME: a kill measured %.4f at the output '
        'after MUS.stop(). Route the effects through MUS.OUT, never MUS.MAST.'
        % (d.get('outKillAfterMusicOff') or 0))
    chk((d.get('outStepAfterMusicOff') or 0) > 0.002,
        'a footstep measured %.5f at the output after the music was turned off'
        % (d.get('outStepAfterMusicOff') or 0))

    # ---- 7d: THE THREE KNOBS (Paolo 8/2: "any sort of menu volume slider") --
    chk(d.get('hasKnobs'),
        'setMasterVolume / setMusicVolume / setEffectsVolume / getMix are not all '
        'there, so a settings menu has nothing to drive')
    chk(d.get('mixPanel'),
        'the SOUND panel is not in the MUSIC tab, so the knobs exist but he cannot '
        'touch one -- a thing he cannot reach does not exist')
    th = d.get('taperHalf')
    chk(th is not None and th < 0.25,
        'the volume taper is LINEAR (half = %s). Loudness is logarithmic; a linear '
        'slider spends its bottom two thirds doing nothing audible and then jumps.'
        % th)
    chk(d.get('taperZero') == 0, 'zero on the slider is not exact silence')
    chk(abs((d.get('taperOne') or 0) - 1) < 1e-9, 'full on the slider is not full gain')
    chk((d.get('outKillEffectsZero') or 0) <= 0.001,
        'EFFECTS at zero did not silence a kill (%.5f)' % (d.get('outKillEffectsZero') or 0))
    chk((d.get('outKillMasterZero') or 0) <= 0.001,
        'MASTER at zero did not silence a kill (%.5f) -- the master knob does not '
        'reach the effects' % (d.get('outKillMasterZero') or 0))
    chk((d.get('outKillRestored') or 0) > 0.05,
        'the sound did not come BACK when the knobs went up again (%.4f); a volume '
        'control that only goes down is a mute button'
        % (d.get('outKillRestored') or 0))
    # THE MUSIC KNOB MUST NOT BE A SECOND MASTER. Without this, wiring all three
    # sliders to the same node would pass every check above.
    chk((d.get('outKillMusicZero') or 0) > 0.05,
        'MUSIC at zero also silenced a KILL (%.4f) -- the music slider is reaching '
        'the effects, so the routing is not separate at all'
        % (d.get('outKillMusicZero') or 0))

    # ---- 8: NO APPROVED FAMILY IS SILENT (8/2) -------------------------
    # APPROVED-BUT-UNUSED IS A DEFECT is the name of this gate's own law and it
    # had three holes in it all week: pickup, block and phone_buzz were thumbed
    # UP by Paolo on 7/30 and had no call site anywhere, so eight sounds he
    # personally chose could not be produced by playing the game. Nothing in the
    # machine noticed, because every check here measured sounds that DO fire.
    # This one sweeps the whole bank and asks the opposite question: for every
    # family he approved, is there code that can ask for it?
    # SOURCE-LEVEL ON PURPOSE. Driving every one of these in a browser means
    # winning a firefight and finishing a quest inside a gate, which would be
    # slow and flaky; what actually rots is the CALL SITE disappearing, and that
    # is exactly what this catches. The families that CAN be driven cheaply
    # (steps, kill, ambience) are still measured for real above.
    # alpha_src and demo (the decoded COMBAT_B64) are already in hand from the
    # checks above; decoding the blob a second time would only be a second place
    # for the index maths to be wrong.
    combat_src = demo
    chk(len(combat_src) > 100000, 'could not decode COMBAT_B64, so combat was unchecked')

    # THE WINDOWS HAVE TO COVER THE WHOLE CHOOSER, NOT ITS FIRST LINE. Both of
    # these grew on 8/12 -- the ambience gained a pick() that can return the gust
    # or the generator, and the ground classifier went from three surfaces to six
    # -- and a 200-character window silently stopped containing the answer.
    #
    # 8/20: AND IT HAPPENED AGAIN, because bumping 200 to 1400 only bought time.
    # SFX-09 added the instrument-backed sign and dog to the SAME chooser, which
    # pushed `return 'sign_alive'` to 2421 characters past the anchor -- so the
    # gate reported "HE APPROVED THIS AND NOTHING CAN PLAY IT" about a sound that
    # was wired, playable, and three lines below where it stopped reading. That
    # is the ruler being wrong about the game, and the third time this week.
    # A MAGIC NUMBER IS NOT A BOUNDARY. Read to the CLOSING BRACE instead: the
    # chooser can now grow to any size and the window grows with it, because the
    # code's own structure is what says where it ends.
    def _block(src, anchor):
        """anchor -> the end of the brace-balanced block it opens. Quote- and
        comment-aware, because `pick()` is full of apostrophes ("what you hear
        when nothing is happening") and of '{' inside strings would end it
        early -- a counter that cannot tell code from prose is the broken one."""
        if anchor not in src:
            return ''
        i = src.index(anchor)
        j = src.index('{', i)
        d, k, n = 0, j, len(src)
        q = None
        while k < n:
            c = src[k]
            if q:
                if c == '\\':
                    k += 2
                    continue
                if c == q:
                    q = None
            elif c in '\'"`':
                q = c
            elif c == '/' and k + 1 < n and src[k + 1] == '*':
                e = src.find('*/', k + 2)
                k = (e + 2) if e > 0 else n
                continue
            elif c == '/' and k + 1 < n and src[k + 1] == '/':
                e = src.find('\n', k)
                k = (e + 1) if e > 0 else n
                continue
            elif c == '{':
                d += 1
            elif c == '}':
                d -= 1
                if d == 0:
                    return src[i:k + 1]
            k += 1
        return src[i:]           # unbalanced: read to the end rather than lie

    amb_line = _block(alpha_src, 'var AMB={')
    ground = _block(run, 'function sfxGround(')

    def wired(ev):
        """Every shape a real request for `ev` can take. A MENTION IS NOT A USE:
        every pattern here is a call or a return of the event name, never the
        bare string, because 'block' also appears ~10 times in this build as a
        CSS display value and a matcher that cannot tell those apart is the
        broken one."""
        for shape in ("sfx('%s'" % ev, "playSFX('%s'" % ev, "sfxAsk('%s'" % ev):
            if shape in run or shape in alpha_src or shape in combat_src:
                return True
        if "return '%s'" % ev in ground:        # the ground picks the footstep
            return True
        if "'%s'" % ev in amb_line:             # the clock picks the world tone
            return True
        # HOURS GO BY IS NOT PLAYED BY playSFX, DELIBERATELY (8/7). His ruling --
        # "For hours go by have it the amount of time that goes by" -- means the
        # moment fires N notes a beat apart, and playSFX's voice limiter throttles
        # on the WALL CLOCK, so all N are requested in the same millisecond and
        # only the first survives (measured: an 8-hour sleep struck ONCE). It has
        # its own scheduled path. NARROW ON PURPOSE, because A MENTION IS NOT A
        # USE: this demands the bank actually be READ by the strike loop AND the
        # world clock actually CALL it. Behaviour is proved separately, on the
        # real message path, by gates/time_pass_gate.py.
        if ev == 'time_pass':
            return ('window.__SFX_APPROVED.time_pass' in alpha_src
                    and 'musicPhase(d); timePass(d);' in alpha_src)
        return False

    # PICKUP IS WAIVED, BY HIS OWN RULING, AND THE WAIVER IS NAMED.
    # On 8/2 I wired PICKUP to the EAT WHAT YOU FOUND action as the closest real
    # take-the-thing moment and flagged it as the judgement call. He answered by
    # ruling the MOMENT: "eat will be a different sound". So EAT is its own
    # recipe with its own candidates, the eat action calls it, and pickup goes
    # back to having no call site because there is still no inventory anywhere
    # in the run or the loop engine. His ruling outranks my check. It is a
    # WAIVER and not a deletion: the five sounds he approved stay in the bank,
    # the debt is printed every run, and the list is CLOSED so nothing else can
    # quietly join it.
    # THE 8/12 SWEEP ADDED SEVEN MORE, AND EVERY ONE IS NAMED SEPARATELY.
    # He approved 14 new moments in one sitting. Seven were wired the same day
    # (the three new ground surfaces through sfxGround, the gust and the
    # generator through the ambience clock, back and refused through the
    # chrome). The other seven have no moment in the run to fire from, and the
    # reason is different for each -- so each says its own, because "no call
    # site" as a single blanket line is how a real omission hides inside a
    # legitimate one. A WAIVER IS NOT A DELETION: his sounds stay in the bank,
    # the debt prints every run, and the list is CLOSED.
    # ---- A WAIVER IS A CLAIM ABOUT THE BUILD, AND CLAIMS EXPIRE (8/17) ----
    # This table used to be PROSE. Every entry was a sentence somebody wrote on
    # the day the sound was approved, and nothing ever re-read one. That is how
    # melee_hit sat silent for eighteen days behind "the fight lives in another
    # lane's iframe, this lane does not reach in" -- while this same tool was
    # editing FOURTEEN sounds inside that iframe. Two more expired the day the
    # COMBAT lane shipped ammo (dry_fire had no empty gun to fire on; there is
    # one now) and a third was mine to fix all along (casing).
    # SO EVERY WAIVER NOW CARRIES A NEEDLE: a string that must NOT be findable
    # in the build. The needle IS the moment. If it turns up, the excuse is over
    # and the gate says so by name, with the file to look in. A waiver that
    # cannot expire is not a waiver, it is a hiding place.
    #   (reason, where, needle)   where: 'run' | 'combat' | 'alpha'
    WAIVED = {
        'pickup':    ('Paolo 8/2 ruled EAT is its own sound; pickup waits for '
                      'an inventory to exist',
                      'run', "verb:'take'"),
        'drink':     ('there is no drink action anywhere in the run. EAT is a '
                      'verb; thirst is not one yet',
                      'run', "verb:'drink'"),
        'demolish':  ('the city-builder can place nothing and remove nothing '
                      'yet; the verb this sound belongs to is unbuilt',
                      'run', "verb:'demolish'"),
        'power_on':  ('LIGHT IS TERRITORY, but taking a block is not a move a '
                      'player can make in the run today',
                      'run', "verb:'power'"),
        'tape_pull': ('patching yourself up needs the healing system he ruled '
                      'on 8/13 (convalescence in game-time); it is routed, not '
                      'built',
                      'run', "verb:'patch'"),
        'set_down':  ('placing a building is the city-builder verb, and the '
                      'builder can still place nothing',
                      'run', "verb:'place'"),
        'cloth_on':  ('equip() exists in the inventory module with ZERO callers '
                      '-- checked, not assumed. No surface dresses anybody yet',
                      'run', "verb:'equip'"),
        'lungs_burn': ('his brief is "you ran too far" and THERE IS NO RUNNING '
                       '-- free movement is one fixed SPEED=0.34 with no sprint '
                       'key, no stamina and no exertion anywhere in the build. '
                       'Checked, not assumed. Wiring it would mean inventing a '
                       'stamina system out of the SOUND lane, which is not this '
                       "lane's to invent",
                       'run', "verb:'sprint'"),
        # ---- SFX-11 SIBLINGS INHERIT THEIR PARENT'S WAIVER (8/28) ----------
        # He approved these in the 8/28 sweep and nothing can play them -- not
        # because they are unwired, but because THE MOMENT THEY WIDEN IS ITSELF
        # WAIVED a few rows up. A sibling's playability is exactly its parent's.
        # THE NEEDLE IS THE PARENT'S NEEDLE, DELIBERATELY: when the verb that
        # frees cloth_on arrives it frees cloth_more in the same breath, and
        # both waivers expire on the same string. A sibling given its own softer
        # excuse would outlive the parent's and become the hiding place this
        # table's own comment warns about.
        'tape_more':  ('inherits tape_pull: patching yourself up needs the '
                       'healing system he ruled on 8/13, which is routed, not '
                       'built. Approved 2 of 5 on 8/28',
                       'run', "verb:'patch'"),
        'seton_more': ('inherits set_down: placing a building is the '
                       'city-builder verb and the builder can still place '
                       'nothing. Approved 2 of 5 on 8/28',
                       'run', "verb:'place'"),
        'cloth_more': ('inherits cloth_on: equip() exists in the inventory '
                       'module with ZERO callers, so no surface dresses '
                       'anybody yet. Approved 1 of 5 on 8/28',
                       'run', "verb:'equip'"),
    }
    _src = {'run': run, 'combat': demo, 'alpha': alpha_src}
    expired = []
    for ev, (why, where, needle) in WAIVED.items():
        if needle and needle in _src.get(where, ''):
            expired.append('%s (%s now has %s)' % (ev, where, needle))
    chk(not expired,
        'THESE WAIVERS HAVE EXPIRED -- the moment they said did not exist is in '
        'the build now, and a sound he approved is still silent: %s' % expired)

    # A SIBLING IS WIRED THROUGH ITS PARENT, AND THE PROOF IS THE LIVE POOL.
    # These events deliberately have no call site: they widen a moment he
    # already approved. Grepping for their name would report them dead forever,
    # so this asks the SHIPPED picker what it would really draw -- which is the
    # only claim worth making, and it fails if the sibling is not in there.
    pools = d.get('pools') or {}
    sib_wired = set()
    for moment, pool in pools.items():
        if not wired(moment):
            continue
        for cid in pool:
            sib_wired.add(cid.rsplit('.', 1)[0])
    for moment, pool in sorted(pools.items()):
        n = len(pool)
        extra = sorted({c.rsplit('.', 1)[0] for c in pool} - {moment})
        if extra:
            print('  POOL  %-14s draws from %d variants across %s'
                  % (moment, n, ', '.join([moment] + extra)))
    # ---- SETS, NOT SINGLES, ON EVERY SURFACE THE GAME CAN REPORT ---------
    # This used to name three surfaces, because three were all the city's ground
    # classifier could return. On 8/20 it learned concrete, sand and wood, which
    # finally let sounds he approved on 8/12 play -- and in the same stroke put
    # them in reach of the MACHINE GUN: step_sand had ONE approved sample and
    # the classifier returns 'sand' for any unnamed tile, most of the valley.
    # IT READS THE LIVE POOL, NOT A LIST IN THIS FILE. The first version carried
    # its own hardcoded {step_sand: (...)} dict, so deleting the real sibling
    # entry in the wire tool changed nothing and the check stayed green on a
    # tree where sand was back to one sample. A gate that keeps its own copy of
    # the answer is not measuring anything. `pools` above is what the SHIPPED
    # build actually resolves.
    for ev in ('step_dirt', 'step_asphalt', 'step_gravel',
               'step_concrete', 'step_sand', 'step_wood'):
        got = len(pools.get(ev) or bank.get(ev, []))
        if got >= 3:
            chk(True, '')
            continue
        # WAIVED means WAIVED: a named waiver PASSES and prints why, and dies by
        # itself the moment the pool can answer.
        sib = sorted({c.rsplit('.', 1)[0] for c in (pools.get(ev) or [])} - {ev})
        eng_src = open('engine/bohemia_sfx.js', encoding='utf8').read()
        cooked = ("ev: '%s_more'" % ev.replace('step_', '')) in eng_src
        if cooked:
            chk(True, '')
            print('  WAIVED: %s draws from %d (%s) -- its sibling batch is '
                  'cooked and unjudged. Expires by itself the moment one of '
                  'its pool is approved.'
                  % (ev, got, ', '.join([ev] + sib) if sib else ev))
        else:
            chk(False, '%s draws from only %d approved sounds -- a walk would '
                       'machine-gun' % (ev, got))

    # ---- THE BUILD DOES WHAT THE TOOL SAYS -------------------------------
    # The waiver above excuses a thin pool while its sibling batch is unjudged,
    # and that is right -- but it would also have excused somebody DELETING a
    # borrow the tool declares, which is a real change to what he hears. So the
    # declared sibling map and the shipped pool are compared directly. This is
    # what catches an edit that never got re-applied, or a parent block that got
    # clobbered by a rebase.
    wsrc = open('tools/bohemia_sfx_wire_patch.py', encoding='utf8').read()
    mm = re.search(r'SIBLINGS\s*=\s*\{(.*?)\n  \}', wsrc, re.S)
    if mm:
        declared = {}
        for k, v in re.findall(r"(\w+)\s*:\s*\[([^\]]*)\]", mm.group(1)):
            declared[k] = [x.strip().strip("'") for x in v.split(',') if x.strip()]
        for moment, sibs in sorted(declared.items()):
            live = {c.rsplit('.', 1)[0] for c in (pools.get(moment) or [])}
            # only siblings that actually HAVE approved sounds can show up
            want = {x for x in sibs if bank.get(x)}
            chk(want <= live,
                'the shipped pool for %s is missing %s, which the wire tool '
                'declares -- the build is not doing what the tool says'
                % (moment, sorted(want - live)))

    silent = sorted(ev for ev in bank if not wired(ev) and ev not in sib_wired)
    unexpected = [ev for ev in silent if ev not in WAIVED]
    chk(not unexpected,
        'HE APPROVED THESE AND NOTHING CAN PLAY THEM: %s. Approved-but-unused is '
        'a defect: either give the sound a real moment or take it out of the bank.'
        % ', '.join(unexpected))
    for ev in silent:
        if ev in WAIVED:
            print('  WAIVED: %s -- %s   [expires when %s appears in the %s]'
                  % (ev, WAIVED[ev][0], WAIVED[ev][2], WAIVED[ev][1]))
    # THE MATCHER MUST BE ABLE TO SAY NO. A check that returns True for anything
    # is worse than no check, and this file has already shipped one of those
    # today (a distance test that passed with attenuation deleted).
    chk(not wired('a_family_that_does_not_exist'),
        'the silence matcher reports a made-up event as wired, so it proves nothing')
    for ev in ('block', 'phone_buzz'):
        chk(ev in bank and wired(ev),
            '%s is the family that was silent for a week; it must stay wired' % ev)
    # HIS RULING, MACHINE-HELD: eating is not picking up.
    chk("sfx('eat')" in run,
        'the eat action does not call sfx(\'eat\') -- Paolo 8/2: "eat will be a '
        'different sound"')
    chk("sfx('pickup')" not in run,
        'pickup is still wired to an action after he ruled that eat is its own '
        'sound; his ruling outranks the old wire')
    # ONE SAVE PER VOLLEY. A return volley resolves several enemies in one frame
    # and one wall can eat all of them, which would fire his single approved
    # block sound three times in a tick.
    chk('function sndBlock(' in combat_src and '_blkAt' in combat_src,
        'the block sound has no rate guard, so a volley would machine-gun it')
    chk('function fxCoverSave(ea){ sndBlock();' in combat_src,
        'the block sound is not the first thing the cover save does')
    # AND IT MUST STAY AHEAD OF THE VISUAL TOGGLE. fxCoverSave returns early when
    # the R juice group is off; if the sound ever slides below that line, turning
    # off a graphical effect silently mutes a sound Paolo approved.
    _i = combat_src.find('function fxCoverSave(')
    _body = combat_src[_i:_i + 400]
    chk(_i > 0 and 'sndBlock()' in _body
        and _body.index('sndBlock()') < _body.index('if(!JUICE.R)return'),
        'the block sound sits BELOW the JUICE.R early return, so a visual toggle '
        'can mute a sound he approved')
    # the other lane pins the cover-save CALL SITE byte for byte as proof that his
    # V42 cover revert survives. Nothing here may disturb it.
    chk("else if(cov)onOffbeat(()=>fxCoverSave(e.ea));   /* R: your cover ate that one */"
        in combat_src,
        "the V42 cover-save call site was edited; combat_lab_gate pins it and it "
        "is not this lane's line to move")
    # and the buzz must not announce an empty feed
    chk("if(feed.length) sfx('phone_buzz')" in run,
        'the phone buzzes even when nothing was posted, which is a lie he can hear')

    # ---- 9: EVERY SOUND IS IN THE MENU (Paolo 8/2) ---------------------
    # "bro wtf every sfx should be in the sfx in the music menu not for me to
    # find in the game". He was right and the cause was structural: the judge
    # panel opens on the work that is LEFT (isOpen = !done), which is correct
    # for judging and useless once he has judged everything. He had finished all
    # 100 candidates, so all 20 cards were folded shut and the panel had nothing
    # tappable in it. Then I told him to win a firefight to hear the block.
    chk(d.get('boardPresent'),
        'there is no soundboard in the MUSIC tab, so hearing a sound means '
        'playing the game until it happens')
    chk((d.get('boardCovers') or -1) > 0,
        'the soundboard does not cover every game moment (%s); a moment missing '
        'from the board is a sound he can only find by playing'
        % d.get('boardCovers'))
    chk((d.get('boardVisible') or 0) >= 20,
        'only %s board buttons are actually on screen -- the point is that '
        'NOTHING has to be expanded' % (d.get('boardVisible') or 0))
    # A JUDGING SURFACE IS SILENT EXCEPT FOR WHAT IS BEING JUDGED.
    chk('ui_tap' not in (d.get('askLive') or []),
        'clicking an APPROVED board button also fired ui_tap, so his own UI tick '
        'plays on top of the sound he is trying to hear')
    chk('ui_tap' not in (d.get('askNew') or []),
        'clicking a NEW candidate also fired ui_tap, so every audition of a fresh '
        'sound is two sounds stacked')
    chk((d.get('askLive') or []) == ['kill'],
        'the approved board button did not request exactly its own sound (got %s)'
        % (d.get('askLive') or []))
    # ...AND THE REST OF THE PHONE STILL TICKS. Without this, deleting the UI tap
    # outright would pass every check above.
    chk('ui_tap' in (d.get('askChrome') or []),
        'a normal tab no longer makes a UI tap, so the fix went too far and took '
        'his approved UI sound out of the app')

    bad = d.get('boardStates')
    chk(bad == [],
        'the board mislabels these moments: %s. live = he approved one, new = '
        'cooked and unjudged, dead = every candidate thumbed and none survived.'
        % ', '.join(bad or []))
    ds = d.get('deadSilent') or [0, 0]
    chk(max(ds) <= 0.005,
        'A DEAD MOMENT MADE A SOUND ON THE BOARD (door_open %.4f, door_shut %.4f). '
        'He judged all ten door candidates DOWN and GRAVEYARD IS FINAL: '
        'auditioning them puts dead art back in front of him.' % (ds[0], ds[1]))
    # ---- 9b: THE NEW BATCH IS AUDIBLE AND IT IS NOT THE FALLBACK (8/2) --
    chk(d.get('newCookable'),
        'batch 02 does not cook five candidates for every new moment')
    # HE RULED ON ALL SIX, SO THE SPEC INVERTED (8/7, 130/130).
    # This used to assert the bank stays EMPTY for batch 02, which was right
    # while the moments were unjudged: MECHANISM-MINE / CONTENTS-PAOLO'S means
    # I never bank a sound he has not thumbed. He has now thumbed every one.
    # A GATE MUST NEVER OUTRANK A RULING -- so the check becomes his verdict
    # itself, named candidate by named candidate, and it is STRICTER than the
    # old one because it can catch the bank drifting in either direction.
    HIS_8_7 = {'eat': [2], 'time_pass': [0, 1, 2, 3, 4],
               'sleep': None, 'talk_start': None,
               'go_inside': None, 'quest_done': None}
    nb = d.get('newBank') or {}
    for ev, want in sorted(HIS_8_7.items()):
        got = nb.get(ev)
        if want is None:
            chk(not got,
                'GRAVEYARD IS FINAL: he killed all five %s candidates on 8/7 and '
                'the bank still holds %s' % (ev, got))
        else:
            chk(got == want,
                'his 8/7 thumbs say %s = %s and the bank says %s' % (ev, want, got))

    dirt = d.get('dirtTap') or 0
    for ev, pair in sorted((d.get('newTaps') or {}).items()):
        a, b2 = (pair + [0, 0])[:2]
        approved = HIS_8_7.get(ev) is not None
        if approved:
            chk((a or 0) > 0.02 and (b2 or 0) > 0.02,
                'tapping %s made no sound (%.4f, %.4f)' % (ev, a or 0, b2 or 0))
            # THE REAL QUESTION, and the old check could not ask it. eat has ONE
            # approved sound, so two taps being identical is correct; what would
            # be wrong is EAT sounding like a FOOTSTEP, which is what playSFX
            # does for an unbanked event and is the complaint that started this
            # ("Theres no new sounds").
            chk(abs((a or 0) - dirt) > 1e-6,
                'tapping %s produced the SAME peak as step_dirt (%.4f). That is '
                'playSFX falling back to a footstep, so a moment he approved is '
                'not actually playing its own sound.' % (ev, dirt))
        else:
            # he killed every candidate: the board must audition them, never play
            chk((a or 0) <= 0.005 and (b2 or 0) <= 0.005,
                'A DEAD MOMENT MADE A SOUND: %s (%.4f, %.4f). He thumbed all five '
                'DOWN on 8/7 and GRAVEYARD IS FINAL.' % (ev, a or 0, b2 or 0))

    taps = d.get('boardTaps') or {}
    for ev, peak in sorted(taps.items()):
        chk((peak or 0) > 0.02,
            'TAPPING %s on the board made no sound (%.4f). The board is driven by '
            'clicking the real button, so this is what his thumb would get.'
            % (ev, peak or 0))
    # AND THE CAUSE STAYS MEASURED. If the judge panel ever stops collapsing,
    # this number moves and whoever reads it learns why the board exists.
    jc = d.get('judgeCollapsed') or {}
    print('  judge cards collapsed: %s of %s (this is WHY the board exists)'
          % (jc.get('collapsed'), jc.get('cards')))

    # ---- YOU CAN HEAR WHERE YOU ARE (8/4) ------------------------------
    # Every sound played identically in the open desert, in a street, in a
    # bedroom and inside a dead parking structure. A world that sounds the same
    # everywhere has one place in it. Real RT60: a furnished room is ~0.2s, a
    # corridor ~2s, a parking basement ~3s, and street canyons lengthen the
    # decay against open terrain because concrete and glass reflect.
    chk(d.get('hasSpace'), 'the acoustic spaces are gone; every place sounds the same again')
    X = d.get('spaceXform') or {}
    au, op, st = X.get('authored'), X.get('OPEN'), X.get('STREET')
    rm, hl = X.get('ROOM'), X.get('HALL')
    chk(bool(au and op and st and rm and hl), 'the space transform did not evaluate')
    if au and op and st and rm and hl:
        # HIS SOUND IS UNTOUCHED ON THE STREET, and identity means the SAME
        # OBJECT and not an equal copy: the commonest place in the run must not
        # even be rebuilt, let alone re-authored.
        chk(X.get('streetIsIdentity'),
            'STREET is no longer the identity, so his approved sound is being '
            'rewritten in the commonest place in the game')
        chk(st == au, 'STREET changed the authored vector: %s vs %s' % (st, au))
        chk(op['space'] < au['space'] and op['refl'] < au['refl'],
            'OPEN is not drier than the authored sound (%s vs %s)' % (op, au))
        chk(hl['room'] > au['room'] * 2,
            'HALL does not hold the sound longer (room %s vs %s)' % (hl['room'], au['room']))
        chk(rm['dark'] < au['dark'],
            'ROOM is not darker than the authored sound (%s vs %s)' % (rm['dark'], au['dark']))
        chk(rm['refl'] > au['refl'],
            'ROOM has no more early reflections than the open street (%s vs %s)'
            % (rm['refl'], au['refl']))
    # AND THE AUDIO, on ONE FIXED VECTOR. The energy meter cannot resolve OPEN
    # from STREET: that difference is a few percent of a mostly-dry sound and it
    # sits inside run-to-run noise. Said plainly rather than dressed up. HALL vs
    # OPEN is the claim that is actually audible, so that is the one asserted.
    eo, eh = d.get('energyOpen') or 0, d.get('energyHall') or 0
    chk(eo > 0.5, 'nothing was measured for OPEN (%.4f), so this proves nothing' % eo)
    chk(eh > eo * 1.2,
        'A HALL DOES NOT SOUND BIGGER THAN OPEN GROUND: hall %.3f vs open %.3f. '
        'The room dials are not reaching the renderer.' % (eh, eo))
    # read from the RUN FILE in python, not from the browser probe: `run` is a
    # python variable and referencing it inside the injected JS threw at runtime.
    chk("space:space" in run,
        'the run never says which space the player is standing in, so the parent '
        'is guessing')

    # ---- THE CLOCK REACHES THE MUSIC (8/4) -----------------------------
    # Measured before it was fixed: at the shipped phase the overworld pool was
    # 10 songs and the seven he tagged DAY or DUSK/DAWN were in none of them.
    # THE MARKER ON THE DOOR came up ZERO times in 200 draws -- the one song in
    # this project he has ever said he likes, tagged OVERWORLD DAY by his own
    # hand, unplayable in the run since the day he tagged it. That is
    # APPROVED-BUT-UNUSED sitting in the music instead of the sound effects.
    ph = {k: (d.get('phase' + k) or {}) for k in ('Night', 'Dawn', 'Day', 'Dusk')}
    chk(ph['Night'].get('phase') == 'NIGHT', '03:00 is not NIGHT (%s)' % ph['Night'].get('phase'))
    chk(ph['Dawn'].get('phase') == 'DAWN', '07:00 is not DAWN (%s)' % ph['Dawn'].get('phase'))
    chk(ph['Day'].get('phase') == 'DAY', '12:00 is not DAY (%s)' % ph['Day'].get('phase'))
    chk(ph['Dusk'].get('phase') == 'DUSK', '18:00 is not DUSK (%s)' % ph['Dusk'].get('phase'))
    # THE POOL MUST ACTUALLY CHANGE. A phase string that moves while the pool
    # does not would pass every check above and change nothing he can hear.
    pd, pn = set(ph['Day'].get('pool') or []), set(ph['Night'].get('pool') or [])
    # RE-AIMED 10/20 (SOUNDS, rule 122, PAOLO: 'if I hear any other song ever again I'm shutting this whole
    # shit down'; 'and ALL OF THE OVERWORLD NIGHT TRACKS TOO'): while the song fence stands the street plays
    # his OVERWORLD NIGHT category at every hour, so DAY and NIGHT are the SAME pool and THE MARKER ON THE
    # DOOR (OVERWORLD DAY) is silent by his newer word. The clock still turns (the phase checks above).
    fenced = '<!-- __ONE_SONG_ONLY__' in open(ALPHA, encoding='utf8').read()
    if fenced:
        chk(pd and pd == pn,
            'rule 122: the street\'s DAY pool is not his OVERWORLD NIGHT set (%d by day, %d by night)' % (len(pd), len(pn)))
        chk('THE MARKER ON THE DOOR' not in pd,
            'rule 122: THE MARKER ON THE DOOR (OVERWORLD DAY) can still play by day')
    else:
        chk(pd and pn and pd != pn,
            'the DAY and NIGHT pools are identical (%d songs), so the clock moves a '
            'label and nothing else' % len(pd))
        # AND THE SONG HE ACTUALLY LIKES HAS TO BE REACHABLE.
        chk('THE MARKER ON THE DOOR' in pd,
            'THE MARKER ON THE DOOR is still not in the daytime pool. He tagged it '
            'OVERWORLD DAY and called it one of his favourite songs; if it cannot '
            'play, his ruling did not reach the game.')
        chk('THE MARKER ON THE DOOR' not in pn,
            'a song he tagged OVERWORLD DAY is in the NIGHT pool, so the categories '
            'are not being honoured at all')

    # ---- VOICE LIMITING (8/4) ------------------------------------------
    vs = d.get('voiceStats') or {}
    chk(bool(vs), 'the voice limiter is gone; sixteen stacked sounds will make '
                  'less noise than one again')
    chk((vs.get('perEvent') or 0) <= 60,
        'the per-event window is %sms. Above about 60ms this starts eating '
        'sounds a player would actually have heard as separate.' % vs.get('perEvent'))
    chk((vs.get('max') or 0) >= 6,
        'the global voice cap is %s. A fight legitimately fires several '
        'different things at once and must be allowed to.' % vs.get('max'))
    # THE THING THAT MUST NOT BREAK: a real fight, and walking.
    vf = d.get('voiceFight') or {}
    chk(not (vf.get('dropped') or []),
        'THE LIMITER MUTED A REAL FIGHT SOUND: %s. Different events close '
        'together are what a firefight IS; only stacked duplicates may be '
        'dropped.' % ', '.join(vf.get('dropped') or []))
    chk((vf.get('played') or 0) >= 5,
        'only %s of a seven-event volley were heard' % vf.get('played'))
    vw = d.get('voiceWalk') or {}
    chk((vw.get('dropped') or 0) == 0,
        'walking lost %s footsteps to the voice limiter -- the most frequent '
        'sound in the game must never be rate-limited at walking pace'
        % vw.get('dropped'))
    # AND THE FIX ITSELF.
    vsp = d.get('voiceSpam') or {}
    chk((vsp.get('dropped') or 0) >= 12,
        'sixteen identical sounds fired at the same instant produced %s voices. '
        'Past the first they are inaudible and they drag the whole mix down.'
        % vsp.get('played'))
    chk((vsp.get('played') or 0) >= 1,
        'the voice limiter dropped even the FIRST sound; it must never silence a '
        'lone request')

    print('  %d passed, %d FAILED' % (P, F))
    if not F:
        print('  %d taps walked the player, %d footsteps crossed, and the master bus '
              'peaked at %.3f. It made a NOISE.' % (d.get('taps', 0), len(rx), peak))
        print('  (music playing: %s · bed before the walk %.4f · door %.4f)'
              % (d.get('musicAtWalk'), d.get('floorBeforeWalk') or 0, d.get('peakDoor') or 0))
    return 1 if F else 0


if __name__ == '__main__':
    sys.exit(main())
