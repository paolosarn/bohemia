#!/usr/bin/env python3
"""
BOHEMIA - THE SONGS GO IN, AND HIS TURN HITS HARD (SOUNDS 10/25/26, row [the songs go in, his turn hits hard], rule 207;
with [the sound never chops], rule 175(b)).

PAOLO 10/25: 'I like the songs, I want you to implement them; there has to be a pretty big difference between the opponent's
turn and my turn... it can't just be one quiet thing that's the difference between their turn and your turn.'

WHAT THIS PUTS IN THE ALPHA AND THE DEMO (the same block in both, between its markers, replaced on a re-run):
  __THE_SONGS_GO_IN__  the thirteen approved songs (his nine at three levels, slices/vote/songs/three_levels/, and the four
    new songs, slices/vote/songs/new_four/) play FROM THEIR RECORDINGS, rendered ahead (175(b)): the game's own transport keeps
    booking every sixteenth on the 120 beat (the one grid, THE ONE BEAT, the fight's beat), and on each step it books, the
    song's recording at the level the game's intensity asks for (window.INTENSITY, KILLMUS's MUS.layers: 0 is level 1, 2 is
    level 2, 4 is level 3) is checked to be sounding at exactly that step's place; a change of level starts the new level at
    the same place on the beat it was asked for (a turn's change is committed on its beat by COMBAT's commit-on-read), a hit
    on that beat into level 3, a drop (a 15 ms cut) out of it. A stalled main thread no longer chops the music: the recording
    plays on in the audio thread while nothing is booked.
  THE LADDER (rule 207(a)): the map and the towns play 1; in a fight, their turn 2 and his turn 3 (before the first turn, the
    formation, 2). The 8/26 talking and crowd triggers no longer raise the map (207: 'the map and the towns play 1').
  THE FOUR NEW SONGS JOIN THE ROTATION (207(a)): each gets a row in MLOOPS that carries no notes (its notes are its
    recording), tagged OVERWORLD NIGHT in CAT_DEFAULTS and CANON in CANON_DEFAULTS, so the fence (rule 122) lets it play and
    the street, a fight and the song after a battle draw it like his others; the opening never opens on one (it has no live
    engine to fall back on while its recording decodes).
  MEMORY (rule 173: it never crashes before a fight): only the playing song's levels are decoded (the map: level 1; a fight:
    2 and 3, level 1 let go once 2 is in), the next song's level 1 a phrase before it is needed; on a phone the recordings
    decode at 24 kHz (a 128 s level is 12 MB, not 25).
  UNTIL A RECORDING IS DECODED, his song plays from his engine live, exactly as before; the swap lands on a beat.
AND IN __THE_SONG_ABOVE_THE_FIGHT__: the fight's lift on the music is set from the levels (they carry the gap now).

Idempotent. python3 tools/bohemia_sounds_the_songs_go_in_patch.py
Gate: gates/the_songs_go_in_gate.js
"""
import hashlib
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTIAL = '--partial' in sys.argv   # a test while songs are still rendering: never committed
SHELLS = [os.path.join(ROOT, 'slices', 'BOHEMIA_ALPHA_0_9.html'), os.path.join(ROOT, 'slices', 'BOHEMIA_DEMO.html')]
SL = os.path.join(ROOT, 'slices')
START = '<!-- __THE_SONGS_GO_IN__ (SOUNDS 10/25, rule 207) -->'
END = '<!-- /__THE_SONGS_GO_IN__ -->'
AFTER = '<!-- /__THE_ONE_BEAT__ -->'
# the fight's lift and trim (rule 207(d): the effects under the music in a fight; the levels carry the gap now)
LIFT_OLD = 'var LIFT = 2.0, TRIM = 0.63,'
LIFT_NEW = 'var LIFT = 1.0, TRIM = 0.5,'
LIFT_MARK = '/* __THE_SONGS_GO_IN__: 1.0 and 0.5 once the re-rendered levels carry the gap (rule 207), 2.0 and 0.63 until then */'


def die(msg):
    print('THE SONGS GO IN PATCH: ' + msg)
    sys.exit(1)


# MORE SONGS (SOUNDS THREE 11/27, rule 488): the batch made the same way as the four goes in the same way; the book is the
# thirteen plus every song in slices/vote/songs/more_songs/index.json
IDXS = ('three_levels', 'new_four', 'more_songs')


def more_count():
    f = os.path.join(SL, 'vote', 'songs', 'more_songs', 'index.json')
    return len(json.load(open(f))['songs']) if os.path.exists(f) else 0


BAND_CACHE = os.path.join(ROOT, 'tools', 'bohemia_songs_band_cache.json')
_BAND = None


def over_db(path, cut=12000.0):
    """The share of a file's energy over cut (Hz), in dB (Welch over the whole file at 44.1 kHz)."""
    import subprocess
    import numpy as np
    from scipy import signal
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '44100', '-f', 'f32le', 'pipe:1'], capture_output=True, stdin=subprocess.DEVNULL)
    x = np.frombuffer(r.stdout, dtype=np.float32)
    f, P = signal.welch(x, 44100, nperseg=4096)
    return float(10 * np.log10(P[f >= cut].sum() / (P.sum() + 1e-30) + 1e-30))


def band_fits_24k(d, v):
    """All three levels keep 40 dB under over 12 kHz (cached by the song's own md5, v)."""
    global _BAND
    if _BAND is None: _BAND = json.load(open(BAND_CACHE)) if os.path.exists(BAND_CACHE) else {}
    key = os.path.relpath(d, SL) + '@' + v
    if key not in _BAND:
        _BAND[key] = max(over_db(os.path.join(d, f)) for f in ('level_1.mp3', 'level_2.mp3', 'level_3.mp3'))
        json.dump(_BAND, open(BAND_CACHE, 'w'), indent=1, sort_keys=True)
    return _BAND[key] <= -40.0


def book():
    songs = {}
    for idx in IDXS:
        if not os.path.exists(os.path.join(SL, 'vote', 'songs', idx, 'index.json')):
            continue
        I = json.load(open(os.path.join(SL, 'vote', 'songs', idx, 'index.json')))
        for s in I['songs']:
            d = os.path.join(SL, s['dir'])
            M = json.load(open(os.path.join(d, 'measured.json')))
            missing = [f for f in ('level_1.mp3', 'level_2.mp3', 'level_3.mp3') if not os.path.exists(os.path.join(d, f))]
            if missing and PARTIAL:
                continue
            if missing:
                die(s['name'] + ': no ' + missing[0] + ' (render it first)')
            # the hit (207(c)) comes with the bigger-gap re-render; until then a song plays without it (rule 221(a): the
            # music goes in the fight now with the renders there are)
            hit = os.path.exists(os.path.join(d, 'hit.mp3'))
            h = hashlib.md5()
            for f in ('level_1.mp3', 'level_2.mp3', 'level_3.mp3') + (('hit.mp3',) if hit else ()):
                h.update(open(os.path.join(d, f), 'rb').read())
            e = {'dir': s['dir'], 'steps': int(M.get('steps') or M['bars'] * 16), 'gain_db': float(M.get('play_gain_db', 0)),
                 'hit': hit, 'v': h.hexdigest()[:8]}
            # ONE DECODER (SOUNDS FIVE 12/5, row 869): a song whose three levels keep 40 dB under over 12 kHz decodes at 24 kHz on a
            # laptop too (a phone has since 10/25): the same song at half the memory; one with a hat up there keeps the full rate
            if band_fits_24k(d, e['v']): e['b24'] = True
            if idx != 'three_levels':
                # a row with no notes: the fence, the street and the stings read its name, its key and its scale
                e['row'] = {'root': int(M['root']) + 31, 'scale': M['mode'], 'wave': 'sine', 'kick': [], 'bass': [], 'hat': [],
                            'inst': {'b': 'osc', 'l': 'pad'}, 'mel': 'longs', 'swing': 0, 'klay': 'drive', 'rendered': True}
            songs[s['name']] = e
    # a song he threw out (an 'out' list in its index, rule 570's way) leaves the thirteen (ask row 1177: THE CHURCH CLOCK STRIKES TWELVE)
    outs = 0
    for idx in ('three_levels', 'new_four'):
        f = os.path.join(SL, 'vote', 'songs', idx, 'index.json')
        if os.path.exists(f): outs += len(json.load(open(f)).get('out') or [])
    want = 13 - outs + more_count()
    if len(songs) != want and not PARTIAL:
        die('the book has %d songs, the rulings name %d (the thirteen and the more songs)' % (len(songs), want))
    probe = os.path.join(SL, 'vote', 'songs', 'probe.mp3')
    if not os.path.exists(probe):
        die('no slices/vote/songs/probe.mp3 (the decoder-delay probe)')
    B = {'made': '10/26', 'more': '11/27', 'rule': [207, 221, 488], 'probe': 'vote/songs/probe.mp3?v=' + hashlib.md5(open(probe, 'rb').read()).hexdigest()[:8],
         'songs': songs}
    fight_song(B)
    return B


# THE ONE FIGHT SONG (SOUNDS NINE 12/11, VAMILY rule 587; tools/bohemia_sounds_one_fight_song.py): every ordinary fight plays ONE song,
# the same every time. The take the index names ('plays': the most tense until his VOTE pick swaps it) goes in the book as 'fight':
# never in the road's rotation (tagged FIGHT, not OVERWORLD NIGHT), only in a fight. Its fallback (587(e)) is the one of his nine
# whose fight levels measure most tense (SLOW BLEED), already in the book.
def fight_song(B):
    f = os.path.join(SL, 'vote', 'songs', 'one_fight_song', 'index.json')
    if not os.path.exists(f):
        return
    I = json.load(open(f))
    t = next((x for x in I['takes'] if x['take'] == I['plays']), None)
    if not t:
        die('one fight song: the index plays take %s, which it does not list' % I['plays'])
    d = os.path.join(SL, t['dir'])
    M = json.load(open(os.path.join(d, 'measured.json')))
    files = ('level_1.mp3', 'level_2.mp3', 'level_3.mp3', 'hit.mp3')
    for x in files:
        if not os.path.exists(os.path.join(d, x)):
            die('one fight song: no ' + t['dir'] + x)
    h = hashlib.md5()
    for x in files:
        h.update(open(os.path.join(d, x), 'rb').read())
    e = {'dir': t['dir'], 'steps': int(M['steps']), 'gain_db': float(M.get('play_gain_db', 0)), 'hit': True, 'v': h.hexdigest()[:8],
         'fight': True, 'take': t['take']}
    if band_fits_24k(d, e['v']): e['b24'] = True
    e['row'] = {'root': int(M['key']['root']), 'scale': M['key']['scale'], 'wave': 'sine', 'kick': [], 'bass': [], 'hat': [],
                'inst': {'b': 'osc', 'l': 'pad'}, 'mel': 'longs', 'swing': 0, 'klay': 'drive', 'rendered': True, 'fight': True}
    B['songs'][I['name']] = e
    B['fight'] = I['name']
    fb = I.get('fallback')
    B['fight_fallback'] = fb if fb in B['songs'] else None
    B['rule'] = B['rule'] + [587]


BLOCK = r'''<!-- __THE_SONGS_GO_IN__ (SOUNDS 10/25, rule 207) -->
<script>
/* ============================================================================
   __THE_SONGS_GO_IN__ (SOUNDS 10/25/26, row [the songs go in, his turn hits hard], rule 207; and rule 175(b))

   PAOLO 10/25: 'I like the songs, I want you to implement them; there has to be a pretty big difference between the
   opponent's turn and my turn... it can't just be one quiet thing that's the difference between their turn and your turn.'

   THE THIRTEEN SONGS PLAY FROM THEIR RECORDINGS (the THREE LEVELS and NEW FOUR lists, the same level files the VOTE
   cards play; a folder named in a comment ships whole, 11/29): level 1 on the map and in the towns, level 2 on their turn, level 3 on his turn, every level of a song one
   timeline. Through a phone's speaker level 2 is 3.6 dB over level 1 and level 3 6.8 dB over level 2, and level 3 is the
   only one with the full drums and the lead (tools/bohemia_sounds_three_levels.js measures and sets it).
   HOW: the game's transport still books every sixteenth on the 120 beat (the one grid: THE ONE BEAT, the fight's beat, the
   street's turns). On each step it books, the recording at the level MUS.layers asks for is checked to be sounding at
   that step's place; a level change starts the new level at the same place, on the beat it was committed on (a turn's
   change is committed on its beat by COMBAT's commit-on-read, read here), with a hit into 3 and a drop out of it.
   RENDERED AHEAD (175(b)): a stalled main thread books nothing, and the recording plays on in the audio thread.
   UNTIL A RECORDING IS DECODED his song plays from his engine live, as it always did, and the swap lands on a beat.
   tools/bohemia_sounds_the_songs_go_in_patch.py; gate gates/the_songs_go_in_gate.js. window.SONGBOOK reads it.
   ========================================================================== */
(function(){
 'use strict';
 if(window.SONGBOOK) return;
 if(typeof MUS==='undefined' || typeof KILLMUS==='undefined') return;
 var BOOK=/*BOOK*/{}/*/BOOK*/;
 var SD=0.125, OFF=0.05, TOL=0.004;
 var R=window.SONGBOOK={ book:BOOK, sets:{}, src:null, ring:[], buses:{}, delay:null, queued:null, warm:[], switches:[], hits:0,
   fallback:0, steps:0, resync:0, errs:[], decoded:0, dropped:0, rate:null };

 function live(){
  try{ var A=MUS.AC; if(!A) return null;
   if(window.OfflineAudioContext && A instanceof window.OfflineAudioContext) return null;
   if(/Offline/.test((A.constructor&&A.constructor.name)||'')) return null;
   return A; }catch(e){ return null; } }
 function nameOf(fi){ try{ var L=MUS.lib(); return L[fi]?L[fi].n:null; }catch(e){ return null; } }
 function entry(){ try{ if((MUS.curSlot||1)!==1) return null; var n=nameOf(MUS.cur); return (n && BOOK.songs[n]) ? n : null; }catch(e){ return null; } }
 function fighting(){ try{ return !!(KILLMUS.threat || KILLMUS.nf); }catch(e){ return false; } }
 /* the fight is coming: its frame is in the page (on a slow phone 9 s before the board), so its levels decode before the first turn */
 function coming(){ try{ return fighting() || !!document.getElementById('fightFrame'); }catch(e){ return false; } }
 function note(o){ o.at=+(performance.now()/1000).toFixed(3); R.switches.push(o); if(R.switches.length>80) R.switches.shift(); }

 /* ---- THE ONE FIGHT SONG (SOUNDS NINE 12/11, VAMILY rule 587) ----------------------------------------------------------
    PAOLO 12/7: 'in Battle Brothers they only had one combat song... they had one impressive combat track and that's all they needed
    ... we need one morbid sounding, realistic, like if you don't succeed you're gonna get your limbs chopped off.'
    Every ordinary fight plays ONE song, the same every time, so the moment it starts he knows it is a fight: BOOK.fight (TOURNIQUET,
    his SLOW BLEED remade, tools/bohemia_sounds_one_fight_song.py). The moment a fight is coming (KILLMUS.coming: its frame in the page,
    seconds before the board; or the fight itself) its levels decode from the bytes held since the first play, and on the next bar
    line the transport takes it from its own first bar (MUS.step 0, the same grid: THE ONE BEAT). Until it is in, the song he walked in
    on carries the fight's level 2, as before. The fight over (KILLMUS settles), the song after the battle (AFTERSONG) takes the next
    of his songs on its bar; if nothing does, the street's pick comes in on the next bar line. The fence lets it sound only in a fight
    and the road's draw never holds it. If its recording cannot load, the fight takes his most tense of the nine (587(e)). */
 function fightName(){ var n=BOOK.fight; if(n && R.fightFailed) n=BOOK.fight_fallback; return (n && BOOK.songs[n]) ? n : null; }
 function fightWant(){ try{ return !!(KILLMUS.threat || KILLMUS.nf || KILLMUS.coming); }catch(e){ return false; } }
 function fiOf(n){ try{ var L=MUS.lib(); for(var i=0;i<L.length;i++) if(L[i] && L[i].n===n) return i; }catch(e){} return -1; }
 R.fightIn=0; R.fightOut=0; R.fightLog=[];
 function flog(o){ o.at=+(performance.now()/1000).toFixed(3); o.step=MUS.step; R.fightLog.push(o); if(R.fightLog.length>40) R.fightLog.shift(); }
 function fightTurn(){
  var fn=fightName(); if(!fn) return;
  var cur=(MUS.curSlot||1)===1 ? nameOf(MUS.cur) : null;
  if(fightWant()){
   if(cur===fn){ R.fightOn=true; return; }
   var S=setOf(fn);
   if(!S.buf.level_2 && !S.buf.level_3){ if(!S.ld.level_2) plan(); return; }   /* decoding: the song he walked in on holds the fight */
   if(MUS.step%16!==0) return;                                                    /* on the bar line */
   var fi=fiOf(fn); if(fi<0) return;
   MUS.cur=fi; MUS.curSlot=1; MUS.step=0; MUS.uiBar=0; R.fightOn=true; R.fightIn++; R.fightGone=0;
   flog({ fight:'in', from:cur, to:fn });
   return;
  }
  if(!R.fightOn) return;
  if(cur!==fn){ R.fightOn=false; R.fightGone=0; return; }                         /* the song after the battle took it */
  if(!R.fightGone) R.fightGone=Date.now();
  try{ if(window.AFTERSONG && AFTERSONG.watch) return; }catch(e){}                 /* the song after the battle is on its way */
  if(MUS.step%16!==0 && Date.now()-R.fightGone<4500) return;
  var c=null; try{ c=CITYMUS.pick(); }catch(e){ c=null; }
  if(!c || c.fi===MUS.cur) return;
  MUS.cur=c.fi; MUS.curSlot=c.slot; MUS.step=0; MUS.uiBar=0; R.fightOn=false; R.fightOut++; R.fightGone=0;
  flog({ fight:'out', from:fn, to:nameOf(c.fi) });
 }
 R.fightOwns=function(){ return !!fightName(); };
 /* the songbook takes THIS fight: its song exists and the fight is the rebuilt one coming (its frame in the page, or the fight on);
    the frozen fight's old door (FIGHTMUS alone) keeps the old hand-off */
 R.fightTakes=function(){ return !!fightName() && (fightWant() || coming()); };
 R.fightName=fightName;
 /* the fence: the fight song sounds only while a fight holds it (and its last bar after), and the road's draw never takes it */
 (function(){
  var F=window.SONGFENCE; if(!F || !BOOK.fight) return;
  var al0=F.allowed, po0=F.pool;
  F.allowed=function(fi, slot){ var n=nameOf(fi);
   if(n && BOOK.songs[n] && BOOK.songs[n].fight) return (slot||1)===1 && (fightWant() || (R.fightOn && (!R.fightGone || Date.now()-R.fightGone<6000)));
   return al0.call(F, fi, slot); };
  F.pool=function(){ return po0.call(F).filter(function(c){ var n=nameOf(c.fi); return !(n && BOOK.songs[n] && BOOK.songs[n].fight); }); };
 })();

 /* ---- THE FOUR NEW SONGS: a row each, no notes (their notes are their recordings), in his set ---------------------- */
 try{
  for(var n0 in BOOK.songs){ var b0=BOOK.songs[n0]; if(!b0.row) continue;
   if(!MLOOPS.some(function(x){ return x.n===n0; })){ var row={ n:n0 }; for(var k0 in b0.row) row[k0]=b0.row[k0]; MLOOPS.push(row); }
   var key=n0+'#1', CAT0=b0.fight ? 'FIGHT' : 'OVERWORLD NIGHT';   /* the one fight song (587): never the road's */
   if(typeof CAT_DEFAULTS!=='undefined' && !CAT_DEFAULTS[key]) CAT_DEFAULTS[key]=[CAT0];
   if(typeof CANON_DEFAULTS!=='undefined' && CANON_DEFAULTS[key]==null) CANON_DEFAULTS[key]=2;
   try{ if(MUS.cats && !MUS.cats[key]) MUS.cats[key]=[CAT0]; }catch(e){}
   try{ if(MUS.V && MUS.V[key]==null) MUS.V[key]=2; }catch(e){}
  }
 }catch(e){ R.errs.push('rows: '+e.message); }
 /* the opening never opens on a song with no live engine under it */
 try{ var mc=MENUMUS.candidates; MENUMUS.candidates=function(){ return mc.call(MENUMUS).filter(function(c){ var n=nameOf(c.fi); return !(n && BOOK.songs[n] && BOOK.songs[n].row); }); }; }catch(e){}

 /* ---- THE LADDER (207(a)): the map and the towns 1; a fight: their turn 2, his turn 3, the formation 2 ------------- */
 (function(){
  var K=KILLMUS, side=null, turn0=K.turn, settle0=K.settle, reset0=K.reset, seen=null;
  K.coming=null;
  K.level=function(){ if(!(this.threat || this.nf || this.coming)) return 1; return side==='you' ? 3 : 2; };
  if(turn0) K.turn=function(s){ side=(s==='them')?'them':'you'; var r=turn0.apply(this, arguments); try{ turnNow(); }catch(e){} return r; };
  if(settle0) K.settle=function(){ side=null; K.coming=null; var r=settle0.apply(this, arguments); setTimeout(function(){ try{ plan(); }catch(e){} }, 0); return r; };
  if(reset0) K.reset=function(){ side=null; K.coming=null; return reset0.apply(this, arguments); };
  K.side=function(){ return side; };
  /* THE FIGHT FROM ITS FIRST FRAME (SOUNDS TWO 11/7, rule 427(a), ask 88: 'music in every fight from the first frame'). MEASURED
     in the demo off the audio: the ladder stayed at the map's 1 until the board was up (2.3 s on the computer, 6.5 to 9 s on
     his phone at 4x) and a map song still in its quiet first bars played the fight's first frames at -65 dB, a phone's silence.
     The fight's frame in the page is the fight coming: its level 2 (the heartbeat on every beat) comes in on the next beat,
     once per frame; the end of the fight settles it as before (the end screen keeps the frame, never lifts it again). */
  setInterval(function(){ try{ var f=document.getElementById('fightFrame');
   if(f && f!==seen){ seen=f; if(!K.nf && !K.threat && !K.coming){ K.coming=f; K.quant=4; K.apply(); } }
   if(!f && K.coming){ K.coming=null; K.apply(); } }catch(e){} }, 100);
  /* THE FIGHT'S MUSIC NEVER BOWS TO A BARK (SOUNDS TWO 11/7, rule 427(a), ask 127: his turn hits much harder, at least 6 dB).
     MEASURED in the demo off the audio, the gains read every 100 ms: the dialogue duck (8/15, -9 dB for as long as a line runs)
     fired on every bark in the fight, and his crew calls his own shots on his turn (rule 143(c)), so his turn sat under the duck
     more than theirs: level 3 read 8 to 17 dB under its file against level 2's 8 to 12, a 6.8 dB gap heard as 3.5. In a fight
     (its frame in the page to its settle) the music does not duck; a line still ducks it everywhere else. */
  (function wrap(){ var d0=window.duckMusic; if(typeof d0!=='function'){ setTimeout(wrap, 250); return; } if(d0.__fight) return;
   var w=function(){ if(K.threat || K.nf || K.coming){ R.ducksHeld=(R.ducksHeld||0)+1; return null; } return d0.apply(this, arguments); };
   w.__fight=true; window.duckMusic=w; })();
 })();

 /* ---- DECODING: on a phone at 24 kHz (since 10/25); on a laptop too for every song whose three levels hold nothing over 12 kHz (b24,
    measured by this patch: SOUNDS FIVE 12/5, row 869, the same song at half the memory), the rest at the laptop's own rate; through
    the one decoder (engine/bohemia_decode.js) when the page has it; the encoder's delay read once, off the hit (one onset, 0.05 s in) */
 function coarse(){ try{ return !!(window.matchMedia && matchMedia('(pointer: coarse)').matches); }catch(e){ return false; } }
 function decode(ab, url, band){
  var A=live();
  if(window.BOH_DECODE && A) return BOH_DECODE.decode(A, ab, url, band||0).then(function(b){ R.rate=b.sampleRate; return b; });
  return new Promise(function(res, rej){
   var C=window.OfflineAudioContext||window.webkitOfflineAudioContext, d=null;
   if(coarse() && C){ try{ d=new C(1, 1, 24000); }catch(e){ d=null; } }
   if(!d) d=A;
   if(!d) return rej(new Error('no audio'));
   R.rate=d.sampleRate;
   try{ var p=d.decodeAudioData(ab, res, rej); if(p && p.then) p.then(res, rej); }catch(e){ rej(e); }
  });
 }
 function onset(b){
  var d=b.getChannelData(0), sr=b.sampleRate, n=Math.min(d.length, Math.round(sr*0.4)), pk=0, i;
  for(i=0;i<n;i++){ var a=Math.abs(d[i]); if(a>pk) pk=a; }
  var th=Math.max(0.002, pk*0.25);
  for(i=0;i<n;i++) if(Math.abs(d[i])>th) break;
  return i>=n ? 0 : Math.max(-0.01, Math.min(0.1, i/sr-OFF));
 }
 /* THE DECODER'S DELAY, read once off the probe (one hard onset exactly 0.05 s into its file, the songs' own encoder): a
    browser that trims the encoder's padding reads 0 (Chromium does), one that keeps it reads the padding; every song's
    step 0 then sits at 0.05 s plus that. */
 var PR=null;
 function probe(){
  if(R.delay!=null) return Promise.resolve();
  if(PR) return PR;
  PR=fetch(BOOK.probe).then(function(r){ if(!r.ok) throw new Error('probe '+r.status); return r.arrayBuffer(); })
   .then(function(ab){ return decode(ab, BOOK.probe, coarse() ? 12000 : 0); }).then(function(b){ R.delay=onset(b); },
    function(e){ R.delay=0; R.errs.push('probe: '+(e&&e.message||e)); });
  return PR;
 }
 function setOf(n){ var s=R.sets[n]; if(!s) s=R.sets[n]={ n:n, b:BOOK.songs[n], ab:{}, buf:{}, ld:{} }; return s; }
 function bytes(s, f){
  if(s.ab[f]) return Promise.resolve(s.ab[f]);
  return fetch(s.b.dir+f+'.mp3?v='+s.b.v).then(function(r){ if(!r.ok) throw new Error(f+' '+r.status); return r.arrayBuffer(); })
   .then(function(ab){ s.ab[f]=ab; return ab; });
 }
 function load(s, f){
  if(s.buf[f]) return Promise.resolve(s.buf[f]);
  if(s.ld[f]) return s.ld[f];
  s.ld[f]=probe().then(function(){ return bytes(s, f); }).then(function(ab){ return decode(ab.slice(0), s.b.dir+f+'.mp3', (coarse() || (s.b.b24 && f!=='hit')) ? 12000 : 0); }).then(function(b){
    delete s.ld[f]; s.buf[f]=b; R.decoded++;
    /* a level the fight asked for, decoded after the turn was told: it comes in on its next beat, not the transport's */
    if(f!=='hit') setTimeout(function(){ try{ turnNow(true); }catch(e){} }, 0);
    return b; },
   function(e){ delete s.ld[f]; R.errs.push(s.n+' '+f+': '+(e&&e.message||e)); if(R.errs.length>20) R.errs.shift();
    if(s.n===BOOK.fight && f!=='hit'){ R.fightFailed=(R.fightFailed||0)+1; }   /* 587(e): his most tense of the nine takes the fight */
    throw e; });
  return s.ld[f];
 }
 /* WHAT IS HELD: the playing song's levels for where he is (on the map level 1 decoded and the fight's two levels as bytes,
    so a fight decodes without a fetch), the hit, the next song's level 1 (its bytes only in a fight) */
 function plan(){
  /* __FIRST_PLAY_IS_LIGHT__ (PLUMBER 8, 11/22, rule 418(a), measured: since the title's own tap runs the music, this book fetched the
     playing song's three levels and its hit (2.3 MB, repo_man's, 26 s in) before the town he starts in was up, FIRST PLAY IS LIGHT P4).
     Until first play nothing is fetched: his song plays live from his engine, as it does until a recording is decoded. */
  if(window.bohemiaFirstPlayHeld && bohemiaFirstPlayHeld()) return;
  var keep={}, n=entry();
  if(n){ var s=setOf(n), k=keep[n]={}; if(s.b.hit) k.hit=1;
   if(coming()){ k.level_2=1; k.level_3=1; if(!s.buf.level_2) k.level_1=1; }
   else { k.level_1=1; k['bytes:level_2']=1; k['bytes:level_3']=1; }
   if(R.src && R.src.n===n && !R.src.stop) k['level_'+R.src.lv]=1; }
  /* THE ONE FIGHT SONG (587): its two fight levels and its hit held as bytes from the first play on (1.6 MB), decoded the moment a
     fight is coming (its frame in the page, seconds before the board), so its first bar is the fight's first sound */
  var fn=fightName();
  if(fn && fn!==n){ var kf=keep[fn]=keep[fn]||{};
   if(coming() || fightWant()){ kf.level_2=1; kf.level_3=1; kf.hit=1; } else { kf['bytes:level_2']=1; kf['bytes:level_3']=1; kf['bytes:hit']=1; } }
  if(fighting() && !R.queued) queue();
  /* the song after this one: queued (its bytes in a fight, its level 1 on the map) or just picked and about to swap in */
  [R.queued, (R.coming && Date.now()-R.coming.t<8000) ? R.coming : null].forEach(function(q){
   if(!q || !BOOK.songs[q.name] || q.name===n) return;
   var kq=keep[q.name]=keep[q.name]||{}; kq['bytes:level_1']=1; if(!fighting() || q===R.coming){ kq.level_1=1; if(BOOK.songs[q.name].hit) kq.hit=1; } });
  /* WARM (rule 237, __THE_PART_OF_TOWN__): while a faction song plays on the map (his engine, no recording), the song a fight
     will take is held ready, its level 1 decoded and its fight levels as bytes, so the fight starts on the recording */
  (R.warm||[]).forEach(function(w){ if(!BOOK.songs[w] || w===n) return; var kw=keep[w]=keep[w]||{};
   kw.level_1=1; kw['bytes:level_2']=1; kw['bytes:level_3']=1; if(BOOK.songs[w].hit) kw.hit=1; });
  for(var m in keep){ var s2=setOf(m);
   for(var f in keep[m]){ if(f.indexOf('bytes:')===0){ bytes(s2, f.slice(6)).catch(function(){}); continue; } load(s2, f).catch(function(){}); } }
  for(var m2 in R.sets){ var s3=R.sets[m2];
   for(var g in s3.buf) if(!(keep[m2] && keep[m2][g])){ delete s3.buf[g]; R.dropped++; }
   if(!keep[m2]) s3.ab={}; }
 }
 setInterval(function(){ try{ if(live() && MUS.playing) plan(); }catch(e){} }, 1000);

 /* ---- THE NEXT SONG, CHOSEN A PHRASE EARLY so its recording is in when the street turns ------------------------------ */
 var pick0=CITYMUS.pick;
 CITYMUS.pick=function(){
  var q=R.queued;
  if(q && q.fi!==MUS.cur && Date.now()-q.t<600000){ R.queued=null;
   try{ if(!window.SONGFENCE || SONGFENCE.allowed(q.fi, q.slot)){ R.coming={ fi:q.fi, slot:q.slot, name:q.name, t:Date.now() }; setTimeout(plan, 0); return { fi:q.fi, slot:q.slot }; } }catch(e){} }
  R.queued=null;
  var c=pick0.apply(this, arguments);
  if(c){ R.coming={ fi:c.fi, slot:c.slot, name:nameOf(c.fi), t:Date.now() }; setTimeout(plan, 0); }
  return c;
 };
 function queue(){
  if(R.queued) return;
  var c=null; try{ c=pick0.call(CITYMUS); }catch(e){ c=null; }
  if(!c || c.fi===MUS.cur) return;
  R.queued={ fi:c.fi, slot:c.slot, name:nameOf(c.fi), t:Date.now() }; plan();
 }

 /* ---- THE PLAYER ---------------------------------------------------------------------------------------------------- */
 function bus(s){
  var A=live(), b=R.buses[s.n];
  if(b && b.context===A && b._to===MUS.MAST) return b;
  b=A.createGain(); b.gain.value=Math.pow(10, (s.b.gain_db||0)/20); b.connect(MUS.MAST); b._to=MUS.MAST; R.buses[s.n]=b; return b;
 }
 function begin(s, lv, k, t, fadeIn){
  var A=live(), src=A.createBufferSource(), g=A.createGain(), now=A.currentTime;
  var off=OFF+(R.delay||0)+k*SD;
  if(t<now){ off+=now-t; t=now; }                 /* a step booked late: the song where it is now, never a rush */
  src.buffer=s.buf['level_'+lv]; src.connect(g); g.connect(bus(s));
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t+(fadeIn||0.006));
  src.start(t, Math.max(0, off));
  var c={ n:s.n, lv:lv, src:src, g:g, t0:t, off0:off, stop:null };
  src.onended=function(){ try{ src.disconnect(); g.disconnect(); }catch(e){} var i=R.ring.indexOf(c); if(i>=0) R.ring.splice(i,1); };
  R.ring.push(c); R.src=c; return c;
 }
 function end(c, t, fade){
  if(!c || c.stop) return; c.stop=t;
  try{ var g=c.g.gain; g.cancelScheduledValues(t); g.setValueAtTime(1, t); g.linearRampToValueAtTime(0, t+fade); c.src.stop(t+fade+0.02); }catch(e){}
 }
 function strike(s, t){
  var hb=s.buf.hit, A=live(); if(!hb || !A) return;
  try{ var h=A.createBufferSource(); h.buffer=hb; h.connect(bus(s)); h.start(Math.max(t, A.currentTime), OFF+(R.delay||0)); R.hits++; }catch(e){}
 }
 /* the level asked for, or the nearest one under it that is decoded, else the nearest over it (a fight just over) */
 function best(s, want){ var l; for(l=want; l>=1; l--) if(s.buf['level_'+l]) return l; for(l=want+1; l<=3; l++) if(s.buf['level_'+l]) return l; return 0; }
 R.stopAll=function(fade){ var A=live(); if(!A) return; var t=A.currentTime; R.ring.slice().forEach(function(c){ c.stop=null; end(c, t, fade||0.06); }); R.src=null; };

 var PS=MUS.playStep;
 MUS.playStep=function(s, t, sc){
  var A=live();
  if(!A || !MUS.playing) return PS.apply(MUS, arguments);   /* an offline render (the cards' recorder), or a step booked by hand
                                                    with the transport stopped (a gate's sweep): his engine, as always */
  try{ fightTurn(); }catch(e){ R.errs.push('fight: '+e.message); }
  try{ if(window.SONGFENCE && !SONGFENCE.ok() && !(MUS._audit && MUS.userPicked)) SONGFENCE.fix('net'); }catch(e){}
  var lay=MUS.layers;                               /* reading it commits a turn's change, on its beat (COMBAT's read) */
  var pend=KILLMUS.pending ? KILLMUS.pending() : null; if(pend) lay=pend.want;   /* a turn already heard (turnNow) holds */
  var n=entry(), c=R.src;
  if(!n){ if(c && !c.stop) end(c, t, 0.3); R.src=null; return PS.apply(MUS, arguments); }
  var S=setOf(n), N=S.b.steps, k=MUS.step%N, want=lay>=4?3:(lay>=2?2:1);
  R.steps++; R.want=want;
  if(k===N-256 && !fighting()) queue();
  if(R.queued && R.queued.name===n) R.queued=null;
  var lv=best(S, want);
  if(!lv){
   if(c && !c.stop && c.n!==n){ end(c, t, 0.3); R.src=null; }
   if(!S.ld.level_1 && !S.ld.level_2) plan();
   if(S.b.row) return;                              /* a new song has no engine notes: it waits for its recording */
   /* __NO_LIVE_SONG_WHILE_IT_COMES__ (SOUND SWEEP ONE 12/13, ask row 1138; records/BOHEMIA_SOUND_SWEEP_ONE_EVERY_SOUND_12_13_26.md s.2):
      MEASURED on the demo, a new game's song played 20 steps (2.5 s) from his live engine and then swapped to its recording mid-phrase.
      A song whose recording is on its way waits for it, silent, and comes in faded on its step; his engine plays live only a song
      with no recording asked for (nothing fetched before first play) or one whose recording failed (its load is let go on an error). */
   if(S.ld.level_1 || S.ld.level_2 || S.ld.level_3){ R.waited=(R.waited||0)+1; return; }
   R.fallback++; return PS.apply(MUS, arguments);   /* his song, live, until its recording is in */
  }
  var at=OFF+(R.delay||0)+k*SD;
  if(c && !c.stop && c.n===n){
   var pos=c.off0+(t-c.t0), drift=pos-at;
   if(c.lv===lv && Math.abs(drift)<TOL) return;    /* sounding, in its place */
   if(c.lv===lv && k===0 && Math.abs(pos-(OFF+(R.delay||0)+N*SD))<TOL){   /* the pass came round: the old one rings its tail */
    c.stop=t; begin(S, lv, 0, t, 0.004); note({ song:n, lv:lv, k:0, why:'round' }); return; }
   if(c.lv!==lv && Math.abs(drift)<TOL && k%4!==0) return;   /* a level change waits for the beat */
   var into3=(lv===3 && c.lv!==3), outOf3=(c.lv===3 && lv!==3);
   if(c.lv===lv) R.resync++;
   end(c, t, outOf3 ? 0.015 : 0.03);
   begin(S, lv, k, t, into3 ? 0.004 : 0.012);
   if(into3) strike(S, t);
   note({ song:n, from:c.lv, lv:lv, want:want, k:k, step:MUS.step, beat:k%4===0, t:+t.toFixed(3), why:c.lv===lv?'resync':(into3?'hit':(outOf3?'drop':'change')) });
   return;
  }
  /* a new song, or the first sound of one: from the engine's fallback the swap waits for the beat */
  if(c && !c.stop && c.n!==n) end(c, t, 0.3);
  else if(!c && R.steps>1 && k%4!==0 && !S.b.row && R.fallback) { R.waited=(R.waited||0)+1; return; }   /* __NO_LIVE_SONG_WHILE_IT_COMES__ (12/13): the recording waits for the beat in silence, never on his engine */
  begin(S, lv, k, t, c ? 0.01 : 0.02);
  note({ song:n, lv:lv, want:want, k:k, step:MUS.step, t:+t.toFixed(3), why:c?'song':'start' });
 };
 R.net=MUS.playStep;
 /* THE TURN ON THE NEXT BEAT HE HEARS (207(c)). The transport books a beat ahead, so waiting for its next booked beat put
    the change 0.5 to 1.0 s after the turn (MEASURED, computer: 0.55 to 0.97 s). The recording is already sounding, so the
    level changes at the song's next beat that has not yet come out of the speaker (40 ms of margin), and the transport,
    booking that beat later, finds it done. */
 function turnNow(decoded){
  var A=live(), c=R.src, n=entry(); if(!A || !c || c.stop || !n || c.n!==n) return;
  var p=KILLMUS.pending ? KILLMUS.pending() : null, wl=p ? p.want : (decoded ? KILLMUS.want : null); if(wl==null) return;
  var want=wl>=4?3:(wl>=2?2:1), S=setOf(n), lv=best(S, want); if(!lv || lv===c.lv) return;
  var d=OFF+(R.delay||0), N=S.b.steps, now=A.currentTime+0.04;
  var pos=c.off0+(now-c.t0), k=Math.ceil((pos-d)/(4*SD)-1e-9)*4, t=c.t0+(d+k*SD-c.off0);
  if(k>=N) return;                                  /* the pass is coming round: the transport's own beat takes it */
  var into3=(lv===3 && c.lv!==3), outOf3=(c.lv===3 && lv!==3);
  end(c, t, outOf3 ? 0.015 : 0.03);
  begin(S, lv, k, t, into3 ? 0.004 : 0.012);
  if(into3) strike(S, t);
  note({ song:n, from:c.lv, lv:lv, want:want, k:k, step:k, beat:true, t:+t.toFixed(3), why:(into3?'hit':(outOf3?'drop':'change'))+(decoded?' decoded':' now') });
 }
 /* stopping the transport stops the recordings (MAST is cut to zero by stop(), and would bring them back with start()) */
 var STOP0=MUS.stop;
 MUS.stop=function(){ try{ R.stopAll(0.06); }catch(e){} return STOP0.apply(this, arguments); };
 R.state=function(){ var c=R.src; return { song:c?c.n:null, level:c?c.lv:0, want:R.want||0, playing:!!(c && !c.stop), fighting:fighting(),
   side:KILLMUS.side?KILLMUS.side():null, delay:R.delay, rate:R.rate, decoded:R.decoded, held:Object.keys(R.sets).map(function(m){ return m+':'+Object.keys(R.sets[m].buf).join(','); }),
   queued:R.queued?R.queued.name:null, hits:R.hits, fallback:R.fallback, waited:R.waited||0, resync:R.resync, errs:R.errs.slice(-5),
   fight:fightName(), fightOn:!!R.fightOn, fightIn:R.fightIn, fightOut:R.fightOut, fightFailed:R.fightFailed||0 }; };
 /* THE BEAT ON THE GRID, read off the decoded recording itself: its loudness in 2.5 ms frames, folded on the eighth note
    (0.25 s) from where the player puts step 0 (0.05 s + the decoder's delay) and averaged, then the steepest rise of that
    average: the kit's onsets on the beat and its eighths rise at phase 0. A fold first and a rise after, so a pad or a tail
    never outvotes the kit (rule 221(c): within 20 ms of a beat or its eighth). ms off the grid, and how steep. */
 R.beatPhase=function(n, lv){
  var s=R.sets[n], b=s&&s.buf['level_'+lv]; if(!b) return null;
  var d=b.getChannelData(0), sr=b.sampleRate, fr=Math.max(1, Math.round(sr*0.0025)), N=Math.floor(d.length/fr), o0=OFF+(R.delay||0);
  var P=0.25, B=100, sum=new Float64Array(B), cnt=new Float64Array(B), i, k;
  for(i=0;i<N;i++){ var t=i*fr/sr-o0; if(t<0) continue; var a=0; for(k=0;k<fr;k++) a+=Math.abs(d[i*fr+k]);
   var j=Math.floor((t%P)/0.0025)%B; sum[j]+=a/fr; cnt[j]++; }
  var avg=new Float64Array(B), mean=0; for(i=0;i<B;i++){ avg[i]=cnt[i]?sum[i]/cnt[i]:0; mean+=avg[i]/B; }
  var best=0, rb=-1; for(i=0;i<B;i++){ var r=avg[i]-avg[(i+B-1)%B]; if(r>rb){ rb=r; best=i; } }
  var ms=best*2.5; if(ms>125) ms-=250;
  return { ms_off_the_grid:ms, rise:+(rb/(mean||1)).toFixed(2), delay_ms:+((R.delay||0)*1000).toFixed(1), rate:sr };
 };
})();
</script>
<!-- /__THE_SONGS_GO_IN__ -->'''


def main():
    B = book()
    block = BLOCK.replace('/*BOOK*/{}/*/BOOK*/', '/*BOOK*/' + json.dumps(B, separators=(',', ':')) + '/*/BOOK*/')
    for p in SHELLS:
        s = open(p, encoding='utf-8').read()
        if START in s:
            a = s.index(START)
            b = s.index(END, a) + len(END)
            s = s[:a] + block + s[b:]
        else:
            if s.count(AFTER) != 1:
                die(os.path.basename(p) + ': the one beat\'s end marker found %d times' % s.count(AFTER))
            s = s.replace(AFTER, AFTER + '\n' + block)
        # the levels carry the fight's lift only once they are the re-rendered ones (every song its hit, rule 207); the
        # renders there were (rule 221(a)) keep the lift the fight had
        lift = LIFT_NEW if all(e['hit'] for e in B['songs'].values()) else LIFT_OLD
        if LIFT_MARK not in s:
            if s.count(LIFT_OLD) != 1:
                die(os.path.basename(p) + ': the fight lift found %d times' % s.count(LIFT_OLD))
            s = s.replace(LIFT_OLD, lift + ' ' + LIFT_MARK)
        else:
            s = re.sub(r'var LIFT = [0-9.]+, TRIM = [0-9.]+,', lift, s, count=1)
        open(p, 'w', encoding='utf-8').write(s)
        print('patched ' + os.path.basename(p) + ': %d songs in the book' % len(B['songs']))


if __name__ == '__main__':
    main()
