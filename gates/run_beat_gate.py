#!/usr/bin/env python3
"""
BOHEMIA RUN BEAT GATE (7/29/26) — the run is on the SONG'S clock, measured.

THE HOLE THIS CLOSES: the walk's beat was the literal `var BEAT=500`, and no
tempo, beat index or transport state ever crossed the parent->run postMessage
vocabulary. The run and the music agreed only because both numbers were typed
the same. That is two clocks that have not drifted yet, not the 120 BPM LAW.

A STATIC CHECK WOULD PROVE NOTHING HERE. "The message exists in the source" and
"the run is actually phase-locked to the studio's AudioContext" are completely
different claims, and only the second one is the law. So this opens the ONE alpha
in a real browser, starts the real MUSIC studio, and measures what the run
believes about time while a song is genuinely playing.

WHAT IT HOLDS:
  1. THE VOCABULARY EXISTS      BOHEMIA_RUN_BEAT is posted by the parent and
                                taken by the run
  2. NO HARDCODED BEAT SURVIVES the door and the slide read the live clock, not
                                a literal
  3. SILENCE IS THE OLD BEHAVIOUR with no song playing the run reports 500 ms
                                and 120 BPM, so this changed nothing about a
                                quiet run
  4. IT LOCKS                   with the studio playing, the run's beat index
                                and ms-per-beat match the studio's own
  5. THE PHASE IS REAL          the run's fractional beat advances with wall
                                clock, lands in [0,1), and two reads a known
                                interval apart differ by that interval in beats
  6. IT LETS GO                 when the music stops the run stops claiming to
                                be locked, instead of freezing on a stale beat
                                that will never be followed by another

Run from repo root:  python3 gates/run_beat_gate.py
"""
import json
import os
import subprocess
import sys
import tempfile

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) or '.'
os.chdir(REPO)

ALPHA = 'slices/BOHEMIA_ALPHA_0_9.html'
RUN = 'slices/BOHEMIA_RUN_CURRENT.html'

JS = r"""
const path=require('path');
function pw(){for(const g of ['/opt/node22/lib/node_modules','/usr/lib/node_modules',
  '/usr/local/lib/node_modules']){try{return require(path.join(g,'playwright'));}catch(e){}}
  return require('playwright');}
(async()=>{
  const {chromium}=pw();
  // autoplay must be allowed or the studio never starts and every measurement
  // below would be measuring silence
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
  const errs=[];
  p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
  await p.goto('file://'+path.join(process.argv[2],'slices','BOHEMIA_ALPHA_0_9.html'));
  await require(path.join(process.argv[2],'tools','bohemia_open_the_game.js')).openTheGame(p).catch(()=>false);   /* RUN EIGHT 12/7, rule 579: the alpha opens on VOTE; its game waits for RUN */
  await p.waitForTimeout(1500);
  await p.evaluate(()=>{const f=document.getElementById('front');if(f)f.click();});
  await p.waitForTimeout(500);
  // open RUN so the frame exists and boots
  await p.evaluate(()=>{const t=[...document.querySelectorAll('.tab')]
    .find(x=>x.getAttribute('data-p')==='run'); if(!t) throw new Error('that tab is not in the bar'); t.click();});
  // ATTACHED, not visible: the panel is display:none until its tab is on, and the
  // frame boots regardless. Waiting for visibility waits forever.
  await p.waitForSelector('#runFrame',{state:'attached',timeout:30000});
  /* __ASK_FOR_THE_RUN_SLICE__ (8/25). THIS GATE WAS THE FIFTH. The alpha stopped
     downloading the 17.8 MB run slice on boot on 8/21 -- deliberately, and its
     own comment says so: "nothing in the product calls this, and the four gates
     that need the frame live ask for it by name". This one did not, so #runFrame
     attached with no src, RB never appeared, and the wait below timed out at 30
     seconds. The gate then reported "the browser run died", which the fleet has
     been reading as a run-slice defect since 8/21.
     SAME SHAPE AS THE OTHER TEN THIS WEEK: the measurement was exactly right
     against the alpha it was written against, and was left in place while the
     alpha moved underneath it. Ask the exported loader by name -- which is what
     it was exported for -- and wait for the frame to finish rather than guessing
     a duration. */
  await p.evaluate(()=>{ if(window.__loadRunSlice) window.__loadRunSlice(); });
  for(let i=0;i<120 && !p.frames().find(f=>f.url().includes('RUN_CURRENT'));i++)
    await p.waitForTimeout(500);
  const fr=p.frames().find(f=>f.url().includes('RUN_CURRENT'))
        || await (await p.$('#runFrame')).contentFrame();
  await fr.waitForLoadState('load').catch(()=>{});
  await p.waitForTimeout(2500);
  await fr.waitForFunction(()=>typeof RB!=='undefined',null,{timeout:30000,polling:200});
  await p.waitForTimeout(800);

  const out={};
  out.bridge=await p.evaluate(()=>!!window.__RUNBEAT_BRIDGE);

  // ---- 3. SILENCE: the old behaviour, untouched
  out.silent=await fr.evaluate(()=>({ms:RB.msPerBeat(),bpm:RB.bpm(),playing:RB.playing()}));

  // ---- start the REAL studio
  await p.evaluate(()=>{ try{ MUS.build(); MUS.start(); }catch(e){} });
  await p.waitForTimeout(2200);
  out.studioPlaying=await p.evaluate(()=>{
    try{ return {playing:!!MUS.playing, step:MUS.step, ms:MUS.stepDur()*4*1000,
                 acState:MUS.AC?MUS.AC.state:'none'}; }catch(e){ return {playing:false}; }
  });

  // ---- 4. LOCK: what the run believes vs what the studio is doing.
  // Read both sides back to back rather than adding a probe responder to the
  // run: this gate belongs to the SOUNDS lane and the run file belongs to
  // another one, so it gets the plumbing and not a line of test scaffolding.
  // A beat is 500 ms; a few ms of skew between the two reads cannot move any
  // of the numbers below.
  const parentSide=await p.evaluate(()=>({
    parentBeat:Math.floor((MUS.step||0)/4), parentMs:MUS.stepDur()*4*1000 }));
  const childSide=await fr.evaluate(()=>({
    beat:Math.floor(RB.beatNow()), msPerBeat:RB.msPerBeat(), playing:RB.playing() }));
  out.locked={parentBeat:parentSide.parentBeat, parentMs:parentSide.parentMs, child:childSide};

  // ---- 5. PHASE advances with the wall clock
  /* A ONE-SECOND WINDOW WAS SAMPLING NOISE (8/25). This read the beat, waited
     1000 ms, read it again, and asserted the difference was 2.000 +/- 0.25
     "because 1 second is exactly 2 beats at 120". It passed most runs and failed
     some, and the failure said "not 120 BPM", which sent me looking for a tempo
     change that does not exist -- the studio is hardcoded to (60/120)/4.
     MEASURED, sampling every 200 ms inside the frame for eight seconds, the
     INSTANTANEOUS rate ranges from 278 to 1542 ms per beat. The run does not
     interpolate smoothly; it RE-SYNCS to the parent's audio clock in steps, so
     the rate is a sawtooth around the true value. Over the whole eight seconds:
         OVERALL 496.3 ms per beat -- 0.7% off 500. The run's clock is right.
     A one-second window catches one or two teeth of that sawtooth, so the old
     check was measuring jitter and calling it tempo. The window has to be long
     enough for the teeth to average out, and the honest instrument is the one
     that actually found this: many samples, taken INSIDE the frame so no
     cross-process latency lands between two reads, and the OVERALL rate. */
  const beats=await fr.evaluate(async()=>{
    const out=[], t0=performance.now();
    for(let i=0;i<21;i++){ out.push([performance.now()-t0, RB.beatNow()]);
      await new Promise(r=>setTimeout(r,200)); }
    return out;});
  {
    const first=beats[0], last=beats[beats.length-1];
    const elapsedMs=last[0]-first[0], db=last[1]-first[1];
    const perBeat=(out.locked&&out.locked.child&&out.locked.child.msPerBeat)||500;
    out.advance={delta:db, elapsedMs, perBeat, samples:beats.length,
                 measuredPerBeat: db>0 ? elapsedMs/db : 0,
                 expected: elapsedMs/perBeat};
  }
  out.phase=await fr.evaluate(()=>RB.phase());

  // ---- 6. LETTING GO when the transport stops
  await p.evaluate(()=>{ try{ MUS.stop(); }catch(e){} });
  await p.waitForTimeout(1800);
  out.afterStop=await fr.evaluate(()=>({playing:RB.playing(),ms:RB.msPerBeat()}));

  out.errs=errs;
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
    print('=== RUN BEAT GATE — the run is on the song\'s clock ===')

    # ---- 1 & 2: the wiring is really there, in both files
    alpha = open(ALPHA, encoding='utf8').read()
    run = open(RUN, encoding='utf8').read()
    chk('RUN BEAT BRIDGE' in alpha, 'the parent carries no beat bridge')
    chk("type:'BOHEMIA_RUN_BEAT'" in alpha, 'the parent never posts BOHEMIA_RUN_BEAT')
    chk('RUN BEAT RECEIVER' in run, 'the run carries no beat receiver')
    chk("'BOHEMIA_RUN_BEAT'" in run, 'the run never listens for the beat')
    chk('rbDoorMs()' in run, 'the door still uses a hardcoded beat')
    chk('rbBeatMs()' in run, 'the slide still uses a hardcoded beat')
    chk('/DOOR_MS)' not in run, 'a hardcoded DOOR_MS is still driving the door animation')

    # the run must not have grown a second AudioContext to do this
    chk('new AudioContext' not in run and 'new (window.AudioContext' not in run,
        'the run built its own AudioContext — one context, the parent\'s')

    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as fh:
        fh.write(JS)
        js = fh.name
    try:
        r = subprocess.run(['node', js, os.path.abspath(REPO)],
                           capture_output=True, text=True, timeout=600)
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

    chk(not d.get('errs'), 'the page threw: %s' % (d.get('errs') or [])[:2])
    chk(d.get('bridge'), 'the beat bridge never installed in a real browser')

    # 3. silence is the old behaviour
    s = d.get('silent') or {}
    chk(abs(s.get('ms', 0) - 500) < 1e-6,
        'a silent run no longer reports 500 ms (got %s) — this was supposed to change '
        'nothing about a quiet run' % s.get('ms'))
    chk(abs(s.get('bpm', 0) - 120) < 1e-6, 'a silent run is not at 120 BPM (got %s)' % s.get('bpm'))
    chk(s.get('playing') is False, 'the run thinks a song is playing when none is')

    # the studio genuinely started, or nothing below means anything
    sp = d.get('studioPlaying') or {}
    chk(sp.get('playing'), 'the MUSIC studio never started, so the lock was never tested '
                           '(audio state: %s)' % sp.get('acState'))

    # 4. it locks
    lk = d.get('locked') or {}
    child = lk.get('child')
    chk(child is not None, 'the run never answered the probe, so its clock is unreadable')
    if child:
        chk(child.get('playing') is True, 'the run does not know a song is playing')
        chk(abs(child.get('msPerBeat', 0) - lk.get('parentMs', 0)) < 1e-6,
            'tempo disagreement: studio %s ms, run %s ms' % (lk.get('parentMs'), child.get('msPerBeat')))
        # the run may legitimately be a beat behind the studio's SCHEDULER, which
        # runs ahead of what you can hear. More than 2 beats apart is a real fault.
        drift = abs(child.get('beat', -999) - lk.get('parentBeat', 0))
        chk(drift <= 2, 'the run is %s beats away from the studio — that is not a lock' % drift)

    # 5. phase is real and moves with the wall clock
    adv = d.get('advance') or {}
    _mpb, _pb = adv.get('measuredPerBeat', 0), adv.get('perBeat', 0) or 1
    chk(abs(_mpb - _pb) <= _pb * 0.05,
        'over %.0f ms and %d samples the run averaged %.1f ms a beat, not %.0f '
        '(%.1f%% off) -- that is a rate error, not the re-sync sawtooth'
        % (adv.get('elapsedMs', 0), adv.get('samples', 0), _mpb, _pb,
           100.0 * abs(_mpb - _pb) / _pb))
    # AND THE WINDOW HAS TO BE LONG ENOUGH FOR THE SAWTOOTH TO AVERAGE OUT.
    # This is the whole reason the old check was flaky, so it is now a claim the
    # gate makes rather than an assumption it holds. A short window would also
    # make the agreement above vacuous.
    chk(adv.get('elapsedMs', 0) >= 3000,
        'the measurement window was only %.0f ms, which is inside the re-sync '
        'jitter (measured 278-1542 ms a beat instantaneously) -- any agreement '
        'over it is luck' % adv.get('elapsedMs', 0))
    chk(adv.get('samples', 0) >= 15,
        'only %s samples, too few to average the sawtooth' % adv.get('samples'))
    chk(abs(adv.get('perBeat', 0) - 500) < 1,
        '120 BPM LAW: a beat is %s ms, not 500' % adv.get('perBeat'))
    ph = d.get('phase', -1)
    chk(0 <= ph < 1, 'phase is outside [0,1): %s' % ph)

    # 6. it lets go
    af = d.get('afterStop') or {}
    chk(af.get('playing') is False,
        'the music stopped and the run still claims to be locked — it would sit on a '
        'stale beat forever')
    chk(abs(af.get('ms', 0) - 500) < 1e-6,
        'after the music stopped the run free-runs at %s ms instead of the last tempo'
        % af.get('ms'))

    print('  %d passed, %d FAILED' % (P, F))
    if not F:
        print('  the run took the studio\'s tempo, tracked its phase, and let go on stop.')
    return 1 if F else 0


if __name__ == '__main__':
    sys.exit(main())
